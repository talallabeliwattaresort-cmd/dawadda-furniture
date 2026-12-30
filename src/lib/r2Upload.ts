export interface R2UploadResult {
  url: string;
  key: string;
  source: 'r2' | 'local-preview';
}

export const isR2Configured = Boolean(import.meta.env.VITE_R2_UPLOAD_ENDPOINT);

/**
 * Uploads an image file to Cloudflare R2 via the configured Worker / API endpoint.
 * Falls back gracefully to a local data URL preview when VITE_R2_UPLOAD_ENDPOINT
 * is not yet configured, so the admin panel remains fully testable locally.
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

  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Image size must be under 15 MB.');
  }

  // Production Cloudflare R2 upload via Cloudflare Worker / serverless endpoint
  if (endpoint) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    return new Promise<R2UploadResult>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', endpoint, true);

      if (uploadToken) {
        xhr.setRequestHeader('Authorization', `Bearer ${uploadToken}`);
      }

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          onProgress(Math.round((event.loaded / event.total) * 100));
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
              key: data.key ?? file.name,
              source: 'r2',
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

  // Local fallback preview when R2 Worker endpoint is not yet set in .env
  onProgress?.(40);
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read local image file.'));
    reader.readAsDataURL(file);
  });
  onProgress?.(100);

  return {
    url: dataUrl,
    key: `local-preview/${folder}/${file.name}`,
    source: 'local-preview',
  };
}
