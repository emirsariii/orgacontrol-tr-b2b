import React, { useState } from 'react';

const WHATSAPP_NUMBER = '905000000000'; // ← Gerçek numarayı buraya girin
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Merhaba, OrgaControl Türkiye ürünleri hakkında bilgi almak istiyorum.'
);

const WhatsAppButton = () => {
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip */}
      <div
        className={`bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-xl
                    shadow-lg whitespace-nowrap transition-all duration-300
                    ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}
      >
        Hemen Yazın 💬
      </div>

      {/* Buton */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="WhatsApp ile iletişime geçin"
        className="relative w-14 h-14 rounded-full shadow-xl flex items-center justify-center
                   transition-transform duration-200 hover:scale-110 active:scale-95"
        style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
      >
        {/* Ping animasyonu */}
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-25" />

        {/* WhatsApp SVG ikonu */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white relative z-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 2C8.28 2 2 8.28 2 16c0 2.44.65 4.73 1.79 6.72L2 30l7.47-1.76A13.93 13.93 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.5a11.44 11.44 0 01-5.83-1.6l-.42-.25-4.33 1.02.99-4.23-.27-.44A11.48 11.48 0 014.5 16C4.5 9.6 9.6 4.5 16 4.5S27.5 9.6 27.5 16 22.4 27.5 16 27.5zm6.29-8.6c-.34-.17-2.02-.99-2.33-1.11-.31-.11-.54-.17-.77.17s-.88 1.11-1.08 1.34-.4.26-.74.09c-.34-.17-1.44-.53-2.74-1.69a10.3 10.3 0 01-1.9-2.36c-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58H9.8c-.2 0-.51.07-.77.34s-1.02.99-1.02 2.42.1 2.81.13 3.01c.03.2 1.28 2.09 3.1 3.56 1.83 1.47 3.23 1.87 4.01 2.06.78.2 1.47.17 2.02.1.62-.07 1.9-.78 2.17-1.53.26-.74.26-1.38.18-1.53-.07-.14-.28-.22-.62-.39z" />
        </svg>
      </button>
    </div>
  );
};

export default WhatsAppButton;
