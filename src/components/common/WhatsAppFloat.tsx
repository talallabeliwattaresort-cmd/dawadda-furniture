import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

export const WhatsAppFloat: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const whatsapp = content.siteText.contact.whatsappNumber || '94712189014';

  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
        'Hello Dewadda by Ivory Furnitures, I would like to inquire about your products.'
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Dewadda by Ivory Furnitures on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[65] gpu-layer flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_16px_rgba(37,211,102,0.36)] ring-4 ring-white/80 hover:scale-105 hover:bg-[#1ebe5d] transition-[transform,background-color] duration-300"
    >
      <MessageCircle className="w-6 h-6" strokeWidth={2} />
    </a>
  );
});
