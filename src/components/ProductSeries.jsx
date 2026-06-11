import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import magicWallImg      from '../assets/products/magic-wall.png';
import myKidsCornerImg   from '../assets/products/mykidscorner.png';
import magicPlayTableImg from '../assets/products/magic-playtable.png';
import magicScreenImg    from '../assets/products/magic-screen.png';

// ---------------------------------------------------------------------------
// Veri
// ---------------------------------------------------------------------------
const SERIES = [
  {
    id: 'magic-wall',
    href: '/urunler/magic-wall',
    badge: 'Duvar Çözümü',
    name: 'Oyun Duvarı',
    tagline: 'Duvara monte, sıfır ayak izi.',
    description:
      'Duvara monte, interaktif oyun panelleri. Az yer kaplayan, dayanıklı ve hijyenik çözümler. Hastane, klinik ve ofis bekleme alanları için ideal. 32″ ile 65″ arasındaki ekran seçenekleriyle her alana uyum sağlar.',
    image: magicWallImg,
    alt: 'Oyun Duvarı — duvara monte interaktif oyun paneli, hastane bekleme alanı',
    accentFrom: '#2563EB',
    accentTo:   '#1d4ed8',
    badgeBg:    'bg-blue-100',
    badgeText:  'text-blue-700',
    features: [
      { icon: '📐', text: 'Duvara flush montaj — sıfır çıkıntı' },
      { icon: '🧼', text: 'IP54 hijyen sertifikası' },
      { icon: '📺', text: '32″ – 65″ ekran seçenekleri' },
      { icon: '🔧', text: 'Kolay kurulum, gizli kablo' },
    ],
    cta: 'Oyun Duvarı',
    imgRight: false,
  },
  {
    id: 'mykidscorner',
    href: '/urunler/mykidscorner',
    badge: 'Köşe Çözümü',
    name: 'Oyun Köşesi',
    tagline: 'Tam entegre, anahtar teslim oyun köşesi.',
    description:
      'Kendi kendine yeten oyun köşeleri. Oturma birimleri ve entegre ekranlarla eksiksiz bir çözüm. Kurulum gerektirmez, anahtar teslim.',
    image: myKidsCornerImg,
    alt: 'Oyun Köşesi — entegre oturma ve ekranlı oyun köşesi AVM ve hastane için',
    accentFrom: '#f97316',
    accentTo:   '#ea580c',
    badgeBg:    'bg-orange-100',
    badgeText:  'text-orange-700',
    features: [
      { icon: '🪑', text: 'Entegre oturma birimi dahil' },
      { icon: '🧩', text: 'Modüler genişleme imkânı' },
      { icon: '✨', text: 'Kolay temizlenebilir yüzey' },
      { icon: '📦', text: 'Hazır kurulum — takıp çalıştır' },
    ],
    cta: 'Oyun Köşesi',
    imgRight: true,
  },
  {
    id: 'magic-playtable',
    href: '/urunler/magic-playtable',
    badge: 'Grup Deneyimi',
    name: 'Oyun Masası',
    tagline: 'Birden fazla çocuk, tek interaktif deneyim.',
    description:
      'Grup oyunları için dijital oyun masaları. Çocukları ve yetişkinleri bir araya getiren interaktif, çok dokunuşlu deneyim. 360° erişim sayesinde masayı çevreleyen herkes oyun oynayabilir.',
    image: magicPlayTableImg,
    alt: 'Oyun Masası — çok dokunuşlu dijital oyun masası AVM ve hastane için',
    accentFrom: '#7c3aed',
    accentTo:   '#6d28d9',
    badgeBg:    'bg-violet-100',
    badgeText:  'text-violet-700',
    features: [
      { icon: '👆', text: '10 nokta çoklu dokunuş' },
      { icon: '🔄', text: '360° erişim — her yönden oynanabilir' },
      { icon: '🛡️', text: 'Temperli cam yüzey — darbe dayanıklı' },
      { icon: '👨‍👩‍👧', text: 'Ebeveyn + çocuk birlikte oynayabilir' },
    ],
    cta: 'Oyun Masası',
    imgRight: false,
  },
  {
    id: 'magic-screen',
    href: '/urunler/magic-screen',
    badge: 'Entegrasyon',
    name: 'Dokunmatik Ekran',
    tagline: 'Mevcut mobilyanıza dijital güç katın.',
    description:
      'Mevcut mobilyalara veya duvarlara entegre edilebilir dokunmatik ekran sistemleri. Minimum tadilat, maksimum etki. Kurumunuzun mevcut iç tasarımına uyum sağlar.',
    image: magicScreenImg,
    alt: 'Dokunmatik Ekran — mobilyaya entegre dokunmatik ekran sistemi',
    accentFrom: '#0d9488',
    accentTo:   '#0f766e',
    badgeBg:    'bg-teal-100',
    badgeText:  'text-teal-700',
    features: [
      { icon: '🪛', text: 'Her mobilyaya uyumlu — VESA montaj' },
      { icon: '🔌', text: 'Gizli kablo yönetimi' },
      { icon: '💰', text: 'En ekonomik giriş çözümü' },
      { icon: '🎨', text: 'Mevcut dekorasyon bütünlüğü korunur' },
    ],
    cta: 'Dokunmatik Ekran',
    imgRight: true,
  },
];

// ---------------------------------------------------------------------------
// Tek seri satırı
// ---------------------------------------------------------------------------
const SerieRow = ({ serie, index }) => {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();
  const isEven = index % 2 === 0;

  return (
    <div
      id={serie.id}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}
                  gap-10 lg:gap-16 items-center py-16 lg:py-20
                  ${index < SERIES.length - 1 ? 'border-b border-gray-100' : ''}`}
    >
      {/* ── Görsel ── */}
      <div className="w-full lg:w-1/2 flex-shrink-0">
        <div className="relative rounded-3xl overflow-hidden shadow-xl group">
          {/* Renk accent şeridi */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-10"
            style={{ background: `linear-gradient(135deg, ${serie.accentFrom}, ${serie.accentTo})` }}
          />
          {!imgError ? (
            <img
              src={serie.image}
              alt={serie.alt}
              onError={() => setImgError(true)}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover transition-transform duration-700
                         group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className="w-full aspect-[4/3] flex items-center justify-center text-white/40"
              style={{ background: `linear-gradient(135deg, ${serie.accentFrom}, ${serie.accentTo})` }}
            >
              <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          {/* Badge */}
          <span className={`absolute top-4 left-4 z-20 text-[10px] font-bold uppercase
                            tracking-widest px-3 py-1 rounded-full
                            ${serie.badgeBg} ${serie.badgeText}`}>
            {serie.badge}
          </span>
        </div>
      </div>

      {/* ── İçerik ── */}
      <div className="w-full lg:w-1/2">
        {/* Seri adı */}
        <h3
          className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 leading-tight"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {serie.name}
        </h3>

        {/* Tagline */}
        <p
          className="text-base font-semibold mb-4"
          style={{ color: serie.accentFrom }}
        >
          {serie.tagline}
        </p>

        {/* Açıklama */}
        <p className="text-gray-500 leading-relaxed mb-7 text-[15px]">
          {serie.description}
        </p>

        {/* Özellikler listesi */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
          {serie.features.map((feat) => (
            <li key={feat.text} className="flex items-center gap-2.5 text-sm text-gray-600">
              <span className="text-base leading-none flex-shrink-0">{feat.icon}</span>
              <span>{feat.text}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => navigate(serie.href)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                     text-sm text-white transition-all duration-200
                     hover:opacity-90 hover:shadow-lg active:scale-95"
          style={{ background: `linear-gradient(135deg, ${serie.accentFrom}, ${serie.accentTo})` }}
        >
          {serie.cta} Hakkında Daha Fazla Bilgi Al
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Ana bileşen
// ---------------------------------------------------------------------------
const ProductSeries = () => (
  <section
    id="product-series"
    aria-labelledby="product-series-heading"
    className="bg-white py-10 lg:py-16"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Başlık ── */}
      <div className="text-center mb-4">
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em]
                         text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
          Ürün Serileri
        </span>
        <h2
          id="product-series-heading"
          className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4"
        >
          Kurumunuza Özel{' '}
          <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
            Dijital Çözümler
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-base text-gray-500 leading-relaxed">
          Bekleme alanınızın boyutuna ve ihtiyacına göre dört farklı seriden birini seçin.
          Her seri, çocukların meşgul, ebeveynlerin huzurlu olduğu bir ortam yaratır.
        </p>
      </div>

      {/* ── Seri Satırları ── */}
      <div>
        {SERIES.map((serie, i) => (
          <SerieRow key={serie.id} serie={serie} index={i} />
        ))}
      </div>

      {/* ── Alt CTA ── */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-400 mb-4">
          Hangi seriyi seçeceğinizden emin değil misiniz?
        </p>
        <a
          href="#catalog"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-6 py-3
                     border-2 border-blue-600 text-blue-600 font-semibold text-sm
                     rounded-xl hover:bg-blue-600 hover:text-white
                     transition-all duration-200"
        >
          Ücretsiz Katalog & Fiyat Listesi Talep Et
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

    </div>
  </section>
);

export default ProductSeries;
