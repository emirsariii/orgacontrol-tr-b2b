import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// ── CSS Logo Bileşeni ──
const Logo = () => (
  <div className="flex items-center gap-2.5 select-none">
    {/* İkon kutusu */}
    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700
                    flex items-center justify-center flex-shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="3" fill="white" stroke="none"/>
        <circle cx="12" cy="12" r="7" strokeOpacity="0.5"/>
        <circle cx="12" cy="12" r="11" strokeOpacity="0.2"/>
      </svg>
    </div>
    {/* Metin */}
    <div className="flex flex-col leading-none">
      <span className="text-[17px] font-extrabold tracking-tight text-gray-900">OrgaControl</span>
      <span className="text-[11px] font-bold tracking-widest text-orange-500 uppercase">Türkiye</span>
    </div>
  </div>
);

const INDUSTRIES_DROPDOWN = [
  {
    id: 'hastaneler',
    href: '/endustriler/hastaneler',
    name: 'Hastaneler & Klinikler',
    desc: 'Hasta bekleme deneyimini iyileştirin',
    icon: '🏥',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    id: 'bekleme',
    href: '/endustriler/bekleme',
    name: 'Bekleme Odaları',
    desc: 'Her beklemeyi keyifli hale getirin',
    icon: '⏳',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    id: 'alisveris',
    href: '/endustriler/alisveris',
    name: 'Alışveriş Merkezleri',
    desc: 'Aileleri daha uzun süre tutun',
    icon: '🛍️',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    id: 'restoran',
    href: '/endustriler/restoran',
    name: 'Restoranlar & Kafeler',
    desc: 'Çocuklu ailelerin ilk tercihi olun',
    icon: '🍽️',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
  {
    id: 'oteller',
    href: '/endustriler/oteller',
    name: 'Oteller',
    desc: 'Aile dostu konaklama deneyimi',
    icon: '🏨',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
  {
    id: 'okullar',
    href: '/endustriler/okullar',
    name: 'Okullar & Eğitim',
    desc: 'Öğrenmeyi eğlenceye dönüştürün',
    icon: '🏫',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
];

const PRODUCTS_DROPDOWN = [
  {
    id: 'magic-wall',
    href: '/urunler/magic-wall',
    name: 'Oyun Duvarı',
    desc: 'Duvara monte interaktif oyun panelleri',
    icon: '🖥️',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    id: 'mykidscorner',
    href: '/urunler/mykidscorner',
    name: 'Oyun Köşesi',
    desc: 'Entegre oturma birimli oyun köşeleri',
    icon: '🎪',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    id: 'magic-playtable',
    href: '/urunler/magic-playtable',
    name: 'Oyun Masası',
    desc: 'Çok dokunuşlu dijital oyun masaları',
    icon: '🎮',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    id: 'magic-screen',
    href: '/urunler/magic-screen',
    name: 'Dokunmatik Ekran',
    desc: 'Mobilyaya entegre dokunmatik ekranlar',
    icon: '📺',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
];

const NAV_LINKS = [
  { label: 'Galeri',      href: '/galeri',      isHash: false },
  { label: 'Seçenekler',  href: '/secenekler',  isHash: false },
  { label: 'Kampanyalar', href: '/kampanyalar',  isHash: false },
  { label: 'SSS',         href: '/sss',         isHash: false },
  { label: 'Hakkımızda',  href: '/hakkimizda',  isHash: false },
];

const Navbar = () => {
  const navigate = useNavigate();
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [dropOpen,    setDropOpen]    = useState(false);   // Ürünler
  const [indDropOpen, setIndDropOpen] = useState(false);   // Endüstriler
  const dropRef    = useRef(null);
  const indDropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dışarı tıklanınca dropdown'ları kapat
  useEffect(() => {
    const onClick = (e) => {
      if (dropRef.current    && !dropRef.current.contains(e.target))    setDropOpen(false);
      if (indDropRef.current && !indDropRef.current.contains(e.target)) setIndDropOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // Mobil menü açıkken body scroll kilitle
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const scrollTo = (href) => {
    setMenuOpen(false);
    setDropOpen(false);
    setIndDropOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Paylaşılan dropdown item render helper
  const renderDropdownItems = (items, onClose) =>
    items.map((p) => (
      <button
        key={p.id}
        onClick={() => { onClose(); navigate(p.href); }}
        className="w-full flex items-center gap-3 px-3 py-3 rounded-xl
                   hover:bg-gray-50 transition-colors duration-150 text-left group"
      >
        <span className={`w-10 h-10 ${p.bg} rounded-xl flex items-center justify-center
                         flex-shrink-0 text-lg`}>
          {p.icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold ${p.color} truncate`}>{p.name}</p>
          <p className="text-xs text-gray-400 truncate">{p.desc}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 flex-shrink-0
                                 transition-colors" />
      </button>
    ));

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)] border-b border-slate-200/60 py-3'
            : 'bg-white/70 backdrop-blur-md border-b border-transparent py-4'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">

            {/* ── Logo ── */}
            <button
              onClick={() => navigate('/')}
              className="flex-shrink-0 focus:outline-none"
              aria-label="OrgaControl Türkiye — Ana Sayfa"
            >
              <Logo />
            </button>

            {/* ── Masaüstü Nav ── */}
            <nav className="hidden md:flex items-center gap-1 flex-1" aria-label="Ana navigasyon">

              {/* ── Endüstriler Dropdown ── */}
              <div className="relative" ref={indDropRef}>
                <button
                  onClick={() => { setIndDropOpen((v) => !v); setDropOpen(false); }}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg
                             transition-colors duration-200
                             ${indDropOpen
                               ? 'text-blue-600 bg-blue-50'
                               : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`}
                  aria-expanded={indDropOpen}
                  aria-haspopup="true"
                >
                  Çözümler
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${indDropOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Endüstriler Dropdown Panel */}
                {indDropOpen && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl
                                  border border-gray-100 overflow-hidden z-50">
                    <div className="p-2">
                      {renderDropdownItems(INDUSTRIES_DROPDOWN, () => setIndDropOpen(false))}
                    </div>
                    <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
                      <p className="text-xs text-gray-400">
                        Sektörünüze özel çözümler için{' '}
                        <button
                          onClick={() => { setIndDropOpen(false); navigate('/iletisim'); }}
                          className="text-blue-600 font-semibold hover:underline"
                        >
                          bizimle iletişime geçin →
                        </button>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Ürünler Dropdown ── */}
              <div className="relative" ref={dropRef}>
                <button
                  onClick={() => { setDropOpen((v) => !v); setIndDropOpen(false); }}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg
                             transition-colors duration-200
                             ${dropOpen
                               ? 'text-blue-600 bg-blue-50'
                               : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'}`}
                  aria-expanded={dropOpen}
                  aria-haspopup="true"
                >
                  Ürünler
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Ürünler Dropdown Panel */}
                {dropOpen && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl
                                  border border-gray-100 overflow-hidden z-50">
                    <div className="p-2">
                      {renderDropdownItems(PRODUCTS_DROPDOWN, () => setDropOpen(false))}
                    </div>
                    <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
                      <button
                        onClick={() => { setDropOpen(false); navigate('/katalog'); }}
                        className="text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Katalog & Fiyat Listesi Talep Et →
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Diğer linkler */}
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.isHash) scrollTo(link.href);
                    else navigate(link.href);
                  }}
                  className="relative px-3.5 py-2 text-sm font-semibold text-slate-600
                             hover:text-blue-600
                             rounded-lg transition-all duration-200
                             after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-0.5
                             after:bg-blue-600 after:rounded-full after:scale-x-0
                             hover:after:scale-x-100 after:transition-transform after:duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => navigate('/iletisim')}
                className="btn-ghost text-slate-500 hover:text-slate-800"
              >
                İletişim
              </button>
              <button
                onClick={() => navigate('/katalog')}
                className="btn-primary text-xs px-5 py-2.5"
              >
                Katalog Talep Et
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* ── Mobil Hamburger ── */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobil Tam Ekran Menü ── */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 md:hidden
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="h-24" />

        <nav className="flex flex-col px-6 pt-4 gap-1 overflow-y-auto">

          {/* Çözümler başlığı */}
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 px-4 mb-2">
            Çözümler
          </p>
          {INDUSTRIES_DROPDOWN.map((p) => (
            <button
              key={p.id}
              onClick={() => { setMenuOpen(false); navigate(p.href); }}
              className="flex items-center gap-3 py-3 px-4 rounded-xl
                         hover:bg-gray-50 transition-colors text-left"
            >
              <span className={`w-9 h-9 ${p.bg} rounded-lg flex items-center justify-center text-base flex-shrink-0`}>
                {p.icon}
              </span>
              <div>
                <p className={`text-sm font-semibold ${p.color}`}>{p.name}</p>
                <p className="text-xs text-gray-400">{p.desc}</p>
              </div>
            </button>
          ))}

          <div className="border-t border-gray-100 my-3" />

          {/* Ürünler başlığı */}
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 px-4 mb-2">
            Ürün Serileri
          </p>
          {PRODUCTS_DROPDOWN.map((p) => (
            <button
              key={p.id}
              onClick={() => { setMenuOpen(false); navigate(p.href); }}
              className="flex items-center gap-3 py-3 px-4 rounded-xl
                         hover:bg-gray-50 transition-colors text-left"
            >
              <span className={`w-9 h-9 ${p.bg} rounded-lg flex items-center justify-center text-base flex-shrink-0`}>
                {p.icon}
              </span>
              <div>
                <p className={`text-sm font-semibold ${p.color}`}>{p.name}</p>
                <p className="text-xs text-gray-400">{p.desc}</p>
              </div>
            </button>
          ))}

          <div className="border-t border-gray-100 my-3" />

          {/* Diğer linkler */}
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                if (link.isHash) scrollTo(link.href);
                else { setMenuOpen(false); navigate(link.href); }
              }}
              className="py-3.5 px-4 text-base font-semibold text-gray-800
                         hover:text-blue-600 transition-colors flex items-center justify-between
                         border-b border-gray-50"
            >
              {link.label}
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </a>
          ))}

          <button
            onClick={() => scrollTo('#catalog')}
            className="mt-5 flex items-center justify-center gap-2 py-4
                       bg-gradient-to-r from-blue-600 to-blue-700
                       text-white font-bold text-base rounded-2xl
                       shadow-lg active:opacity-80 transition-opacity"
          >
            Teklif Al
            <ChevronRight className="w-5 h-5" />
          </button>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
