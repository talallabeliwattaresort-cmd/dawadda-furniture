import React, { useRef, useState } from 'react';
import { Check, CloudUpload, Image as ImageIcon, Loader2 } from 'lucide-react';
import { isR2Configured, uploadImageToR2 } from '../../lib/r2Upload';

interface ImageUploaderProps {
  label?: string;
  value: string;
  folder?: string;
  onChange: (nextUrl: string) => void;
  compact?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  value,
  folder = 'general',
  onChange,
  compact = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const result = await uploadImageToR2(file, folder, setProgress);
      onChange(result.url);
      setStatusMsg(
        result.source === 'r2'
          ? 'Uploaded to Cloudflare R2'
          : 'Loaded local preview (configure VITE_R2_UPLOAD_ENDPOINT for R2)'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[0.66rem] uppercase tracking-[0.2em] text-[#8E161A] font-medium">
          {label}
        </label>
      )}

      <div
        className={`flex ${
          compact ? 'flex-row items-center gap-3' : 'flex-col sm:flex-row gap-4'
        } bg-[#FAF8F3] border border-[#B28B68]/30 p-3`}
      >
        {/* Live Preview */}
        <div
          className={`${
            compact ? 'w-16 h-16' : 'w-full sm:w-28 h-28 sm:h-24'
          } shrink-0 overflow-hidden bg-[#F2EADF] border border-[#B28B68]/20 flex items-center justify-center`}
        >
          {value ? (
            <img
              src={value}
              alt={label || 'Preview'}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#75472F]/50" />
          )}
        </div>

        {/* Controls */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleFile(e.target.files?.[0])}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#8E161A] text-[#FAF8F3] text-[0.66rem] uppercase tracking-[0.18em] hover:bg-[#B91C20] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Uploading {progress}%
                </>
              ) : (
                <>
                  <CloudUpload className="w-3.5 h-3.5" />
                  {isR2Configured ? 'Upload to Cloudflare R2' : 'Upload Image (R2 / Preview)'}
                </>
              )}
            </button>
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://images.yourdomain.com/... or /images/..."
            aria-label={label ? `${label} URL` : 'Image URL'}
            className="w-full bg-[#FFFFFF] border border-[#B28B68]/30 px-3 py-1.5 text-[0.72rem] text-[#25211F] focus:outline-none focus:border-[#8E161A]"
          />

          {statusMsg && (
            <p className="inline-flex items-center gap-1.5 text-[0.68rem] text-[#8E161A]">
              <Check className="w-3 h-3 text-[#B91C20]" />
              {statusMsg}
            </p>
          )}
          {errorMsg && <p className="text-[0.68rem] text-[#B91C20]">{errorMsg}</p>}
        </div>
      </div>
    </div>
  );
};
