import React, { useRef, useState } from 'react';
import {
  Check,
  CloudUpload,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  X,
} from 'lucide-react';
import { isR2Configured, uploadImageToR2 } from '../../lib/r2Upload';

const BUILTIN_IMAGES = [
  { label: 'Hero — Living Room', url: '/images/hero-living.png' },
  { label: 'Hero — Bedroom', url: '/images/hero-bedroom.png' },
  { label: 'Hero — Interior', url: '/images/hero-interior.png' },
  { label: 'Card — Living Room', url: '/images/card-living.png' },
  { label: 'Card — Bedroom', url: '/images/card-bedroom.png' },
  { label: 'Card — Interior', url: '/images/card-interior.png' },
  { label: 'Custom Interiors', url: '/images/interior-custom.png' },
  { label: 'Craft — Hands Carving', url: '/images/craft-hands.png' },
  { label: 'Craft — Carved Detail', url: '/images/craft-detail.png' },
  { label: 'Craft — Timber Grain', url: '/images/craft-grain.png' },
  { label: 'Space — Dining', url: '/images/space-dining.png' },
  { label: 'Space — Office', url: '/images/space-office.png' },
  { label: 'Space — Outdoor', url: '/images/space-outdoor.png' },
  { label: 'Space — Storage', url: '/images/space-storage.png' },
  { label: 'Hotel & Villa', url: '/images/hotel-villa.png' },
  { label: 'Product — Accent Chair', url: '/images/product-accent-chair.png' },
  { label: 'Product — Console', url: '/images/product-console.png' },
  { label: 'Product — Melamine Wardrobe', url: '/images/product-melamine-wardrobe.png' },
  { label: 'Product — Mattress', url: '/images/cat-mattress.png' },
  { label: 'Product — Foam Mattress', url: '/images/product-mattress-foam.png' },
  { label: 'Electrical — Appliances', url: '/images/cat-electrical.png' },
  { label: 'Electrical — Rice Cooker', url: '/images/product-rice-cooker.png' },
  { label: 'Electrical — Washing Machine', url: '/images/product-washing-machine.png' },
  { label: 'Power Tools — Kit', url: '/images/cat-powertools.png' },
  { label: 'Power Tools — Cordless Drill', url: '/images/tool-drill.png' },
  { label: 'Power Tools — Sander & Saw', url: '/images/tool-sander-saw.png' },
] as const;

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
  const [dragging, setDragging] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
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
      const dims =
        result.width && result.height && result.sizeKB
          ? ` (${result.width}×${result.height} · ${result.sizeKB} KB)`
          : '';
      setStatusMsg(
        result.source === 'r2'
          ? `Uploaded to Cloudflare R2${dims}`
          : `Optimized & ready locally${dims} — click Save to apply`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[0.66rem] uppercase tracking-[0.2em] text-[#8E161A] font-medium">
          {label}
        </label>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!dragging) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex ${
          compact ? 'flex-row items-center gap-3' : 'flex-col sm:flex-row gap-4'
        } border p-3 transition-colors ${
          dragging
            ? 'bg-[#F6EFE6] border-[#8E161A] border-dashed'
            : 'bg-[#FAF8F3] border-[#B28B68]/30'
        }`}
      >
        {/* Live Preview */}
        <div
          className={`${
            compact ? 'w-16 h-16' : 'w-full sm:w-28 h-28 sm:h-24'
          } shrink-0 overflow-hidden bg-[#F2EADF] border border-[#B28B68]/20 flex items-center justify-center relative`}
        >
          {value ? (
            <>
              <img
                src={value}
                alt={label || 'Preview'}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setStatusMsg(null);
                }}
                title="Clear image"
                aria-label="Clear image"
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#25211F]/75 text-[#FAF8F3] flex items-center justify-center hover:bg-[#8E161A] cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </>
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
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#8E161A] text-[#FAF8F3] text-[0.65rem] uppercase tracking-[0.18em] hover:bg-[#B91C20] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Optimizing {progress}%
                </>
              ) : (
                <>
                  <CloudUpload className="w-3.5 h-3.5" />
                  {isR2Configured ? 'Upload Image (R2)' : 'Upload / Drop Image'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#B28B68]/40 bg-[#FFFFFF] text-[#75472F] text-[0.64rem] uppercase tracking-[0.16em] hover:border-[#8E161A] hover:text-[#8E161A] transition-colors cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Site Library
            </button>
          </div>

          <input
            type="text"
            value={value.startsWith('data:') ? '[Uploaded compressed image]' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or drag & drop a file here..."
            aria-label={label ? `${label} URL` : 'Image URL'}
            className="w-full bg-[#FFFFFF] border border-[#B28B68]/30 px-3 py-1.5 text-[0.72rem] text-[#25211F] focus:outline-none focus:border-[#8E161A]"
          />

          {statusMsg && (
            <p className="inline-flex items-center gap-1.5 text-[0.68rem] text-[#8E161A]">
              <Check className="w-3 h-3 text-[#B91C20] shrink-0" />
              {statusMsg}
            </p>
          )}
          {errorMsg && <p className="text-[0.68rem] text-[#B91C20]">{errorMsg}</p>}
        </div>
      </div>

      {/* Quick Built-in Site Image Picker */}
      {pickerOpen && (
        <div className="bg-[#FFFFFF] border border-[#B49361] p-3 space-y-2.5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-[0.64rem] uppercase tracking-[0.18em] text-[#8E161A] font-medium">
              Select from Existing Site Images
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="text-[#75472F] hover:text-[#8E161A] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-48 overflow-y-auto pr-1">
            {BUILTIN_IMAGES.map((item) => {
              const selected = value === item.url;
              return (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => {
                    onChange(item.url);
                    setPickerOpen(false);
                    setStatusMsg(`Selected "${item.label}" — click Save to apply`);
                  }}
                  className={`text-left border p-1 transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#8E161A] bg-[#FAF8F3]'
                      : 'border-[#B28B68]/25 hover:border-[#8E161A]'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#F2EADF] overflow-hidden mb-1">
                    <img
                      src={item.url}
                      alt={item.label}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[0.58rem] text-[#25211F] truncate">{item.label}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
