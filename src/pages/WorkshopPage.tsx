import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Hammer,
  ImagePlus,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSiteContent } from '../context/SiteContentContext';
import { uploadImageToR2 } from '../lib/r2Upload';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';
import { PaymentBadges } from '../components/common/PaymentBadges';

interface UploadedPhoto {
  id: string;
  name: string;
  url: string;
  isCloudUrl: boolean;
}

const ITEM_TYPES = [
  'Custom Solid Wood Bed / Bedroom Set',
  'Custom Sofa / Living Room Set',
  'Custom Dining Table & Chairs',
  'Custom Wardrobe / Cupboard',
  'Custom Pantry Cupboards / Kitchen',
  'Melamine Custom Unit (Piyestra / Kingstar)',
  'Carved Doors / Staircase / Partition',
  'Other Customised Woodwork',
];

const TIMBER_OPTIONS = [
  'Seasoned Sri Lankan Mahogany',
  'Plantation Grade-A Teak',
  'Nadun / Jak Hardwood',
  'Piyestra / Kingstar Melamine',
  'Open to Workshop Recommendation',
];

export const WorkshopPage: React.FC = () => {
  useDocumentMeta(
    'Workshop & Custom Order Placement — Dewadda by Ivory Furnitures and Wood Workers',
    'Upload a photo of your desired furniture design, describe your specifications, and place a customized order directly with our Malpana, Kengalle workshop.'
  );

  const { content } = useSiteContent();
  const contact = content.siteText.contact;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [itemType, setItemType] = useState(ITEM_TYPES[0]);
  const [timber, setTimber] = useState(TIMBER_OPTIONS[0]);
  const [dimensions, setDimensions] = useState('');
  const [details, setDetails] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    setUploading(true);
    try {
      const added: UploadedPhoto[] = [];
      for (const file of Array.from(files).slice(0, 6 - photos.length)) {
        const res = await uploadImageToR2(file, 'custom-orders');
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          url: res.url,
          isCloudUrl: res.source === 'r2',
        });
      }
      setPhotos((prev) => [...prev, ...added]);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to attach image. Please try a JPG or PNG file.'
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const buildWhatsAppMessage = (refCode?: string) => {
    const lines = [
      `Hello Dewadda by Ivory Furnitures (Workshop Custom Order${refCode ? ` #${refCode}` : ''})`,
      `Name: ${customerName}`,
      `Phone: ${phone}`,
      `Item: ${itemType}`,
      `Material / Timber: ${timber}`,
      dimensions ? `Dimensions: ${dimensions}` : null,
      `Details: ${details}`,
      photos.length > 0
        ? `Reference Photos Attached (${photos.length}): ${photos
            .map((p) => (p.isCloudUrl ? p.url : p.name))
            .join(', ')}`
        : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `IFW-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(refCode);
    try {
      const existing = JSON.parse(localStorage.getItem('dewadda_workshop_orders') || '[]') as unknown[];
      existing.unshift({
        refCode,
        customerName,
        phone,
        itemType,
        timber,
        dimensions,
        details,
        photoCount: photos.length,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('dewadda_workshop_orders', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // ignore local storage errors
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setDetails('');
    setDimensions('');
    setPhotos([]);
  };

  return (
    <div className="bg-[#FAF8F3] pt-28 sm:pt-36 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Page Header */}
        <div className="max-w-3xl">
          <p className="font-sinhala text-xs text-[#852E2A] mb-2">
            වැඩපොළ සහ විශේෂ ඇණවුම් — ඡායාරූපයක් අමුණා විස්තරය එවන්න
          </p>
          <p className="label-editorial text-[#75472F] mb-3">
            Workshop · Custom Order Placement
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
            Upload a Photo &amp; Order Your{' '}
            <span className="italic text-[#4B211A]">Customised Furniture</span>
          </h1>
          <p className="text-sm text-[#75472F] mt-4 leading-relaxed max-w-2xl">
            At Ivory Furnitures and Wood Workers, we manufacture customised furniture orders directly in our Malpana, Kengalle workshop. Upload a reference photo of the design you have in mind, write your requirements and measurements below, and send it straight to our craftsmen.
          </p>
        </div>

        <LiyawelaDivider animate={false} className="my-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Photo Upload & Custom Order Placement Form */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#B28B68]/25 p-6 sm:p-10 shadow-[0_14px_40px_rgba(75,33,26,0.04)]">
            {submittedRef ? (
              <div className="bg-[#FAF8F3] border border-[#B49361] p-7 sm:p-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#4B211A] text-[#FAF8F3] flex items-center justify-center shrink-0">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-[0.22em] text-[#852E2A]">
                      Order Reference · #{submittedRef}
                    </p>
                    <h2 className="font-serif text-3xl text-[#25211F]">
                      Custom Order Details Ready
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#FFFFFF] border border-[#B28B68]/25 p-5">
                  <div>
                    <span className="text-[#75472F] block">Customer</span>
                    <strong className="text-[#25211F]">{customerName}</strong> ({phone})
                  </div>
                  <div>
                    <span className="text-[#75472F] block">Requested Item</span>
                    <strong className="text-[#25211F]">{itemType}</strong>
                  </div>
                  <div>
                    <span className="text-[#75472F] block">Material / Timber</span>
                    <strong className="text-[#25211F]">{timber}</strong>
                  </div>
                  {dimensions && (
                    <div>
                      <span className="text-[#75472F] block">Dimensions</span>
                      <strong className="text-[#25211F]">{dimensions}</strong>
                    </div>
                  )}
                  <div className="sm:col-span-2 pt-2 border-t border-[#F2EADF]">
                    <span className="text-[#75472F] block mb-1">Description / Notes</span>
                    <p className="text-[#25211F] leading-relaxed whitespace-pre-line">
                      {details}
                    </p>
                  </div>
                </div>

                {photos.length > 0 && (
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2.5">
                      Uploaded Reference Photo{photos.length > 1 ? 's' : ''} ({photos.length})
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="aspect-[4/3] rounded-sm overflow-hidden border border-[#B28B68]/30 bg-[#FFFFFF]"
                        >
                          <img
                            src={photo.url}
                            alt={photo.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
                      buildWhatsAppMessage(submittedRef)
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] text-white text-[0.72rem] uppercase tracking-[0.2em] font-medium hover:bg-[#1ebe5d] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Now via WhatsApp ({contact.whatsappDisplay})
                  </a>
                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent(
                      `Custom Workshop Order #${submittedRef} — ${itemType}`
                    )}&body=${encodeURIComponent(buildWhatsAppMessage(submittedRef))}`}
                    className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#4B211A] text-[#4B211A] text-[0.72rem] uppercase tracking-[0.2em] hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-3 text-xs uppercase tracking-[0.18em] text-[#75472F] hover:text-[#4B211A] cursor-pointer"
                  >
                    Place Another Order
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-serif text-3xl text-[#25211F]">
                    Custom Order Placement Form
                  </h2>
                  <p className="text-xs text-[#75472F] mt-1">
                    Attach a photo of your preferred design and describe the details below (ඡායාරූපය අමුණා විස්තරය ලියන්න).
                  </p>
                </div>

                {/* Photo Upload Dropzone */}
                <div>
                  <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                    Upload Design / Reference Photo (Up to 6 Photos) *
                  </label>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      void handleFilesSelected(e.dataTransfer.files);
                    }}
                    className="border-2 border-dashed border-[#B28B68]/50 bg-[#FAF8F3] p-6 sm:p-8 text-center hover:border-[#4B211A] transition-colors"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => void handleFilesSelected(e.target.files)}
                    />
                    <div className="w-12 h-12 rounded-full bg-[#F2EADF] text-[#4B211A] flex items-center justify-center mx-auto mb-3">
                      {uploading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <ImagePlus className="w-5 h-5" strokeWidth={1.6} />
                      )}
                    </div>
                    <p className="font-serif text-xl text-[#25211F]">
                      {uploading
                        ? 'Processing your photo...'
                        : 'Drop furniture photos here or click to upload'}
                    </p>
                    <p className="text-xs text-[#75472F] mt-1 mb-4">
                      Upload sketches, showroom inspirations, or room photos (JPG, PNG, WebP — max 15MB)
                    </p>
                    <button
                      type="button"
                      disabled={uploading || photos.length >= 6}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4B211A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#852E2A] disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Choose Photo{photos.length > 0 ? 's' : ''}
                    </button>
                  </div>

                  {uploadError && (
                    <p className="text-xs text-[#852E2A] mt-2">{uploadError}</p>
                  )}

                  {/* Uploaded Photo Previews */}
                  {photos.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative group aspect-[4/3] rounded-sm overflow-hidden border border-[#B28B68]/35 bg-[#F2EADF]"
                        >
                          <img
                            src={photo.url}
                            alt={photo.name}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(photo.id)}
                            aria-label={`Remove ${photo.name}`}
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#25211F]/80 text-white flex items-center justify-center hover:bg-[#852E2A] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <span className="absolute bottom-0 inset-x-0 bg-[#25211F]/70 text-[#FAF8F3] text-[0.62rem] px-2 py-1 truncate">
                            {photo.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Customer Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Telephone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 7X XXX XXXX"
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>
                </div>

                {/* Item & Timber */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Furniture / Order Type
                    </label>
                    <select
                      value={itemType}
                      onChange={(e) => setItemType(e.target.value)}
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    >
                      {ITEM_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Preferred Timber / Material
                    </label>
                    <select
                      value={timber}
                      onChange={(e) => setTimber(e.target.value)}
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    >
                      {TIMBER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                    Approximate Dimensions / Quantity (Optional)
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="e.g., 6ft × 6.5ft King Bed, 3-Door Wardrobe 4ft wide, or Quantity: 2"
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                  />
                </div>

                {/* Written Description / Details */}
                <div>
                  <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                    Order Description &amp; Special Details (විස්තරය) *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe the colour, polish finish, carvings, fabric shade, delivery town or any special customisation details..."
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#4B211A] text-[#FAF8F3] text-[0.72rem] uppercase tracking-[0.22em] hover:bg-[#852E2A] transition-colors cursor-pointer"
                  >
                    Submit Custom Order <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <PaymentBadges compact />
                </div>
              </form>
            )}
          </div>

          {/* Right: Workshop Details & Credentials */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#4B211A] text-[#FAF8F3] p-7 space-y-5">
              <div className="flex items-center gap-2.5 text-[#B49361]">
                <Hammer className="w-4 h-4" />
                <span className="label-editorial">Our Manufacturing Workshop</span>
              </div>
              <h2 className="font-serif text-3xl leading-tight">
                Ivory Furnitures &amp; Wood Workers
              </h2>
              <p className="text-xs text-[#FAF8F3]/80 leading-relaxed">
                Every customised order is built from seasoned timber by our in-house woodworkers in Malpana, Kengalle — ensuring durable joinery, honest materials and factory-direct pricing.
              </p>

              <div className="space-y-3.5 pt-3 border-t border-[#FAF8F3]/15 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B49361] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Workshop Address</p>
                    <p className="text-[#FAF8F3]/75 mt-0.5">{contact.workshopAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B49361] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Showroom Address</p>
                    <p className="text-[#FAF8F3]/75 mt-0.5">{contact.showroomAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#B49361] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Registration &amp; Property Mark</p>
                    <p className="text-[#FAF8F3]/75 mt-0.5">
                      Reg. Nos: {contact.regNumbers.join(' / ')}
                    </p>
                    <p className="text-[#FAF8F3]/75">
                      Property Mark: {contact.propertyMark}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B49361] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Direct Lines</p>
                    <div className="text-[#FAF8F3]/75 mt-0.5 space-y-0.5">
                      {contact.phones.map((num) => (
                        <p key={num}>{num}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F2EADF] border border-[#B28B68]/30 p-6 space-y-3">
              <p className="label-editorial text-[#852E2A]">How Custom Orders Work</p>
              <ol className="space-y-2.5 text-xs text-[#25211F]/85 list-decimal list-inside leading-relaxed">
                <li>Upload one or more photos of the furniture design you want.</li>
                <li>Write your preferred timber, size, finish and delivery details.</li>
                <li>Submit the form or send straight to our WhatsApp desk for a fast price quote.</li>
                <li>Confirm your order with cash, bank transfer, or Visa / Mastercard.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
