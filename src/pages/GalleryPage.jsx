import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import useSEO from '../hooks/useSEO';

import hospitalWall    from '../assets/gallery/hospital-wall.png';
import mallCorner      from '../assets/gallery/mall-corner.png';
import restaurantTable from '../assets/gallery/restaurant-table.png';
import automotiveDealer from '../assets/gallery/automotive-dealer.png';
import pharmacyScreen  from '../assets/gallery/pharmacy-screen.png';
import hotelLobby      from '../assets/gallery/hotel-lobby.png';

const GALLERY = [
  {
    id: 1,
    src: hospitalWall,
    title: 'Hastane Bekleme Salonu',
    subtitle: 'Oyun Duvarı — Duvar Montaj Çözümü',
    sector: 'Sağlık',
    sectorColor: 'bg-blue-100 text-blue-700',
    product: 'Oyun Duvarı',
    desc: 'Pediatri bekleme salonunda duvara monte Oyun Duvarı. Çocuklar panele koşarken ebeveynler danışmanlara odaklanıyor.',
  },
  {
    id: 2,
    src: mallCorner,
    title: 'AVM Oyun Köşesi',
    subtitle: 'Oyun Köşesi — Entegre Oturma Çözümü',
    sector: 'Perakende',
    sectorColor: 'bg-orange-100 text-orange-700',
    product: 'Oyun Köşesi',
    desc: 'Alışveriş merkezinde 3 çocuğun aynı anda kullandığı entegre oyun köşesi. Ebeveynler rahatça alışveriş yapıyor.',
  },
  {
    id: 3,
    src: restaurantTable,
    title: 'Aile Restoranı',
    subtitle: 'Oyun Masası — Grup Oyun Çözümü',
    sector: 'Gastronomi',
    sectorColor: 'bg-violet-100 text-violet-700',
    product: 'Oyun Masası',
    desc: 'Premium aile restoranında köşeye yerleştirilmiş dijital Oyun Masası. Aileler daha uzun oturuyor, ikinci sipariş artıyor.',
  },
  {
    id: 4,
    src: automotiveDealer,
    title: 'Otomotiv Bayii',
    subtitle: 'Oyun Duvarı — Bekleme Alanı Çözümü',
    sector: 'Otomotiv',
    sectorColor: 'bg-gray-100 text-gray-700',
    product: 'Oyun Duvarı',
    desc: 'Premium araç galerisinde bekleme alanına monte Oyun Duvarı. Servis süresince çocuklar eğleniyor, müşteri memnuniyeti artıyor.',
  },
  {
    id: 5,
    src: pharmacyScreen,
    title: 'Eczane Bekleme Noktası',
    subtitle: 'Dokunmatik Ekran — Mobilya Entegrasyonu',
    sector: 'Sağlık',
    sectorColor: 'bg-blue-100 text-blue-700',
    product: 'Dokunmatik Ekran',
    desc: 'Eczanede raf sistemine entegre Dokunmatik Ekran. Mevcut mobilyayı bozmadan minimum yatırımla dijital dönüşüm.',
  },
  {
    id: 6,
    src: hotelLobby,
    title: 'Otel Lobisi',
    subtitle: 'Oyun Köşesi — Lobi Çözümü',
    sector: 'Konaklama',
    sectorColor: 'bg-teal-100 text-teal-700',
    product: 'Oyun Köşesi',
    desc: 'Lüks otel lobisinde check-in alanı yakınına konumlanan Oyun Köşesi. Aileli misafirler oteli tekrar tercih ediyor.',
  },
];

const FILTERS = ['Tümü', 'Sağlık', 'Perakende', 'Gastronomi', 'Otomotiv', 'Konaklama'];

// ── Lightbox ───────────────────────────────────────────────────────────────────
const Lightbox = ({ item, onClose, onPrev, onNext }) => (
  <div
    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
    onClick={onClose}
  >
    <div
      className="relative max-w-4xl w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Kapat */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-9 h-9 bg-black/50 hover:bg-black/80
                   rounded-full flex items-center justify-center text-white transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Sol / Sağ */}
      <button
        onClick={onPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/50
                   hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={onNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/50
                   hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Görsel */}
      <img
        src={item.src}
        alt={item.title}
        className="w-full max-h-[65vh] object-cover"
      />

      {/* Açıklama */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${item.sectorColor}`}>
            {item.sector}
          </span>
          <span className="text-xs text-gray-400">{item.product}</span>
        </div>
        <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
      </div>
    </div>
  </div>
);

// ── Tek Kart ──────────────────────────────────────────────────────────────────
const GalleryCard = ({ item, onClick }) => (
  <div
    className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-sm
               hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    onClick={onClick}
  >
    <img
      src={item.src}
      alt={item.title}
      loading="lazy"
      className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
    />

    {/* Hover overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.sectorColor}`}>
          {item.sector}
        </span>
      </div>
      <h3 className="text-white font-bold text-sm leading-snug">{item.title}</h3>
      <p className="text-white/70 text-xs mt-1">{item.subtitle}</p>
    </div>

    {/* Zoom ikonu */}
    <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full
                    flex items-center justify-center opacity-0 group-hover:opacity-100
                    transition-opacity duration-300">
      <ZoomIn className="w-4 h-4 text-white" />
    </div>

    {/* Sektör badge (her zaman görünür) */}
    <div className="absolute top-3 left-3">
      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm ${item.sectorColor}`}>
        {item.sector}
      </span>
    </div>
  </div>
);

// ── Ana Sayfa ─────────────────────────────────────────────────────────────────
const GalleryPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Tümü');
  const [lightbox, setLightbox]         = useState(null);

  useSEO({
    title: 'Galeri — Kurulum Örnekleri',
    description: 'Hastane, AVM, restoran ve otomotiv sektöründen gerçek kurulum fotoğrafları. OrgaControl Türkiye interaktif çocuk oyun sistemleri.',
    canonical: '/galeri',
  }); // index

  const filtered = activeFilter === 'Tümü'
    ? GALLERY
    : GALLERY.filter((g) => g.sector === activeFilter);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prevItem = () => setLightbox((i) => (i - 1 + filtered.length) % filtered.length);
  const nextItem = () => setLightbox((i) => (i + 1) % filtered.length);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="bg-white border-b border-gray-100 pt-28 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm text-gray-400
                       hover:text-gray-700 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Ana Sayfaya Dön
          </button>

          <span className="inline-block text-xs font-black uppercase tracking-widest
                           text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
            Kurulum Galerisi
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
            Gerçek Mekânlar, Gerçek Çocuklar
          </h1>
          <p className="text-gray-500 text-base max-w-2xl">
            Farklı sektörlerden kurulum örneklerimiz. Her mekâna uyum sağlayan
            esnek tasarımlarımızı keşfedin.
          </p>
        </div>
      </div>

      {/* ── Filtreler ── */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex gap-2 overflow-x-auto scrollbar-none">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200
                ${activeFilter === f
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <GalleryCard
              key={item.id}
              item={item}
              onClick={() => openLightbox(idx)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            Bu kategoride henüz kurulum görseli bulunmuyor.
          </div>
        )}

        {/* Alt CTA */}
        <div className="mt-16 bg-gray-900 rounded-3xl p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Kendi Mekânınızda Nasıl Görünür?
          </h2>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            Ücretsiz keşif ziyareti talep edin — ekibimiz alanınızı yerinde değerlendirerek
            size en uygun çözümü önersin.
          </p>
          <button
            onClick={() => navigate('/iletisim')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600
                       hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-colors"
          >
            Ücretsiz Keşif Talep Et →
          </button>
        </div>
      </div>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <Lightbox
          item={filtered[lightbox]}
          onClose={closeLightbox}
          onPrev={prevItem}
          onNext={nextItem}
        />
      )}
    </div>
  );
};

export default GalleryPage;
