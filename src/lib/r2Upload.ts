export interface R2UploadResult {
  url: string;
  key: string;
  source: 'r2' | 'local-preview';
  width?: number;
  height?: number;
  sizeKB?: number;
}

export const isR2Configured = Boolean(import.meta.env.VITE_R2_UPLOAD_ENDPOINT);

interface CompressedImage {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  filename: string;
}

/**
 * Resizes and compresses uploaded images in the browser before uploading to R2
 * or storing locally, preventing huge 5-10 MB phone photos from slowing down
 * the live site or overflowing localStorage / Firestore document limits.
 */
async function compressImageFile(
  file: File,
  folder: string
): Promise<CompressedImage> {
  const maxDim = folder === 'hero' ? 1100 : folder === 'interiors' ? 840 : 720;

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode selected image file.'));
      el.src = objectUrl;
    });

    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
    const width = Math.max(1, Math.round(srcW * scale));
    const height = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);

    // Keep PNG when file is small/logo/transparent, otherwise crisp JPEG for small local/R2 size
    const keepPng = file.type === 'image/png' && (folder === 'logo' || file.size < 180 * 1024);
    const mime = keepPng ? 'image/png' : 'image/jpeg';
    const quality = folder === 'hero' ? 0.84 : 0.82;

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Image compression failed.'))),
        mime,
        quality
      );
    });

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to encode compressed image.'));
      reader.readAsDataURL(blob);
    });

    const baseName = file.name.replace(/\.[^.]+$/, '');
    const ext = keepPng ? 'png' : 'jpg';

    return {
      blob,
      dataUrl,
      width,
      height,
      filename: `${baseName}.${ext}`,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Uploads an image file to Cloudflare R2 via the configured Worker / API endpoint.
 * Automatically resizes & optimizes images on the client first, and falls back
 * cleanly to a compact data URL when VITE_R2_UPLOAD_ENDPOINT is not configured.
 */
export async function uploadImageToR2(
  file: File,
  folder = 'general',
  onProgress?: (percent: number) => void
): Promise<R2UploadResult> {
  const endpoint = import.meta.env.VITE_R2_UPLOAD_ENDPOINT as string | undefined;
  const uploadToken = import.meta.env.VITE_R2_UPLOAD_TOKEN as string | undefined;

  if (!file.type.startsWith('image/')) {
    throw new Error('Only image files (JPG, PNG, WebP, AVIF) are supported.');
  }

  if (file.size > 20 * 1024 * 1024) {
    throw new Error('Image size must be under 20 MB.');
  }

  onProgress?.(20);
  const compressed = await compressImageFile(file, folder);
  const sizeKB = Math.max(1, Math.round(compressed.blob.size / 1024));
  onProgress?.(45);

  // Production Cloudflare R2 upload via Cloudflare Worker / serverless endpoint
  if (endpoint) {
    const formData = new FormData();
    formData.append(
      'file',
      new File([compressed.blob], compressed.filename, { type: compressed.blob.type })
    );
    formData.append('folder', folder);

    return new Promise<R2UploadResult>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', endpoint, true);

      if (uploadToken) {
        xhr.setRequestHeader('Authorization', `Bearer ${uploadToken}`);
      }

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          onProgress(45 + Math.round((event.loaded / event.total) * 55));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const data = JSON.parse(xhr.responseText) as { url?: string; key?: string };
            if (!data.url) {
              reject(new Error('R2 upload endpoint did not return a public image URL.'));
              return;
            }
            resolve({
              url: data.url,
              key: data.key ?? compressed.filename,
              source: 'r2',
              width: compressed.width,
              height: compressed.height,
              sizeKB,
            });
          } catch {
            reject(new Error('Invalid JSON response from R2 upload endpoint.'));
          }
        } else {
          reject(
            new Error(
              `R2 upload failed (HTTP ${xhr.status}): ${xhr.responseText || xhr.statusText}`
            )
          );
        }
      };

      xhr.onerror = () => {
        reject(new Error('Network error while uploading image to Cloudflare R2.'));
      };

      xhr.send(formData);
    });
  }

  // Compact local/Firestore-safe fallback when R2 Worker endpoint is not set in .env
  onProgress?.(100);
  return {
    url: compressed.dataUrl,
    key: `local-preview/${folder}/${compressed.filename}`,
    source: 'local-preview',
    width: compressed.width,
    height: compressed.height,
    sizeKB,
  };
}
