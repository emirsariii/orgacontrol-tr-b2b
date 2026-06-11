import React from 'react';
import { Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const FOOTER_LINKS = {
  'Ürünler': [
    { label: 'Oyun Duvarı',       href: '/urunler/magic-wall' },
    { label: 'Oyun Köşesi',       href: '/urunler/mykidscorner' },
    { label: 'Oyun Masası',       href: '/urunler/magic-playtable' },
    { label: 'Dokunmatik Ekran',  href: '/urunler/magic-screen' },
    { label: 'Seçenekler',        href: '/secenekler' },
    { label: 'Kampanyalar',       href: '/kampanyalar' },
  ],
  'Çözümler': [
    { label: 'Hastaneler & Klinikler',  href: '/endustriler/hastaneler' },
    { label: 'Bekleme Odaları',         href: '/endustriler/bekleme' },
    { label: 'Alışveriş Merkezleri',    href: '/endustriler/alisveris' },
    { label: 'Restoranlar & Kafeler',   href: '/endustriler/restoran' },
    { label: 'Oteller',                 href: '/endustriler/oteller' },
    { label: 'Okullar & Eğitim',        href: '/endustriler/okullar' },
  ],
  'Keşfet': [
    { label: 'Galeri',       href: '/galeri' },
    { label: 'Hakkımızda',   href: '/hakkimizda' },
    { label: 'SSS',          href: '/sss' },
    { label: 'Katalog',      href: '/katalog' },
    { label: 'İletişim',     href: '/iletisim' },
  ],
  'Yasal': [
    { label: 'KVKK Aydınlatma Metni', href: '/kvkk' },
    { label: 'Çerez Politikası',      href: '/cerez-politikasi' },
    { label: 'Kullanım Koşulları',    href: '/kullanim-kosullari' },
  ],
};

const CONTACT_ITEMS = [
  { Icon: Phone, text: '+90 (212) 000 00 00', href: 'tel:+902120000000' },
  { Icon: Mail,  text: 'info@orgacontrol.com.tr', href: 'mailto:info@orgacontrol.com.tr' },
  { Icon: MapPin, text: 'İstanbul, Türkiye', href: null },
];

const Footer = () => {
  const year     = new Date().getFullYear();
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-900 text-gray-300" aria-label="Site alt bilgisi">

      {/* ── CTA Bandı ── */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row
                        items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <p className="text-lg font-bold text-white mb-1">
              Kurumunuz için ücretsiz keşif randevusu alın
            </p>
            <p className="text-sm text-blue-100">
              Uzmanlarımız mekânınızı değerlendirip size özel çözüm sunar.
            </p>
          </div>
          <button
            onClick={() => navigate('/iletisim')}
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3
                       bg-white text-blue-700 font-bold text-sm rounded-xl
                       hover:bg-blue-50 transition-colors duration-200 shadow-lg"
          >
            Randevu Al
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Ana Footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10">

          {/* ── Sol: Logo + Açıklama ── */}
          <div className="lg:col-span-2">
            <img
              src={logo}
              alt="OrgaControl Türkiye logosu"
              className="h-10 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Bekleme salonlarını çocuklar için güvenli, eğlenceli ve hijyenik
              bir deneyime dönüştüren interaktif dijital çözümler.
            </p>

            {/* İletişim */}
            <ul className="space-y-3">
              {CONTACT_ITEMS.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm text-gray-400">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Sağ: Linkler ── */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-sm text-gray-400 hover:text-white
                                 hover:translate-x-0.5 inline-block text-left
                                 transition-all duration-150"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Alt Bar ── */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5
                        flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600 text-center sm:text-left">
            © {year} OrgaControl Türkiye. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-gray-600 text-center">
            🔒 KVKK kapsamında kişisel verileriniz güvence altındadır.
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
