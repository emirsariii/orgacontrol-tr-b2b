import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import useSEO from '../hooks/useSEO';

/* ── Renk Paleti ── */
const COLORS = [
  { name: 'Okyanus Mavisi',   hex: '#2563EB' },
  { name: 'Gökyüzü',          hex: '#38bdf8' },
  { name: 'Nane Yeşili',      hex: '#34d399' },
  { name: 'Orman Yeşili',     hex: '#16a34a' },
  { name: 'Kavun',            hex: '#fb923c' },
  { name: 'Mercan',           hex: '#f43f5e' },
  { name: 'Mor',              hex: '#a855f7' },
  { name: 'Lacivert',         hex: '#1e3a5f' },
  { name: 'Antrasit',         hex: '#374151' },
  { name: 'Krem',             hex: '#fef3c7' },
  { name: 'Beyaz',            hex: '#ffffff', border: true },
  { name: 'Özel Renk',        hex: 'gradient', gradient: 'linear-gradient(135deg,#f43f5e,#a855f7,#2563EB)' },
];

/* ── HPL Kaplamalar ── */
const HPL_OPTIONS = [
  { id: 'wood-light', label: 'Açık Ahşap', emoji: '🪵', desc: 'Doğal meşe görünümü' },
  { id: 'wood-dark',  label: 'Koyu Ahşap', emoji: '🌲', desc: 'Wenge / koyu ceviz' },
  { id: 'solid',      label: 'Düz Renk',   emoji: '🎨', desc: 'Geniş renk paleti' },
  { id: 'custom',     label: 'Özel Baskı', emoji: '🖨️', desc: 'Logo & kurumsal kimlik' },
  { id: 'metal',      label: 'Metal Görünüm', emoji: '🔩', desc: 'Fırçalanmış alüminyum efekti' },
];

/* ── Aksesuarlar ── */
const ACCESSORIES = [
  {
    id: 'seat-cube',
    name: 'Seat Cube',
    subtitle: 'Eşleşen Oturma Küpleri',
    emoji: '🪑',
    desc: 'Ürünlerinizle renk ve doku uyumu sağlayan modüler oturma küpleri. HPL kaplama veya kumaş kaplama seçeneği mevcuttur.',
    tags: ['HPL Kaplama', 'Kumaş Seçeneği', 'Modüler'],
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 'mooboo-farm',
    name: 'MooBoo — Çiftlik',
    subtitle: 'Motor Beceri Panosu',
    emoji: '🐄',
    desc: 'Çiftlik temalı fiziksel motor beceri panosu. Küçük parçalar, döner diskler ve hareketli elemanlarla analog oyun deneyimi.',
    tags: ['0–5 Yaş', 'Analog Oyun', 'Eğitici'],
    color: 'from-green-500 to-emerald-700',
  },
  {
    id: 'mooboo-space',
    name: 'MooBoo — Uzay',
    subtitle: 'Motor Beceri Panosu',
    emoji: '🚀',
    desc: 'Uzay temalı motor beceri panosu. Gezegenler, roketler ve düğmelerle dolu interaktif yüzey.',
    tags: ['3–8 Yaş', 'Analog Oyun', 'Merak'],
    color: 'from-violet-500 to-purple-700',
  },
  {
    id: 'mooboo-road',
    name: 'MooBoo — Yolculuk',
    subtitle: 'Motor Beceri Panosu',
    emoji: '🚗',
    desc: 'Yolculuk temalı motor beceri panosu. Arabalar, trafik işaretleri ve sürüş rotalarıyla dolu eğitici panel.',
    tags: ['2–7 Yaş', 'Analog Oyun', 'Merak'],
    color: 'from-orange-500 to-amber-700',
  },
  {
    id: 'mooboo-dolphin',
    name: 'MooBoo — Deniz',
    subtitle: 'Motor Beceri Panosu',
    emoji: '🐬',
    desc: 'Deniz temalı motor beceri panosu. Balıklar, mercanlar ve su altı dünyasından hareketli elemanlar.',
    tags: ['2–6 Yaş', 'Analog Oyun', 'Doğa'],
    color: 'from-teal-500 to-cyan-700',
  },
  {
    id: 'magic-floor',
    name: 'Magic Floor',
    subtitle: 'İnteraktif Zemin Çözümü',
    emoji: '🌟',
    desc: 'MyKidsCorner sistemlerine opsiyonel olarak eklenebilen interaktif zemin paneli. Çocuklar üzerinde yürüyerek oyun oynuyor.',
    tags: ['MyKidsCorner ile', 'Zemin Kurulum', 'Hareketli Oyun'],
    color: 'from-yellow-500 to-orange-600',
  },
  {
    id: 'led',
    name: 'LED Aydınlatma Şeridi',
    subtitle: 'Atmosfer & Dikkat Çekme',
    emoji: '💡',
    desc: 'Tüm sistemlere eklenerek kurumunuzun marka renginde aydınlatma efekti sağlar. Hem estetik hem dikkat çekici.',
    tags: ['Tüm Seriler', 'RGB Seçenek', 'Marka Rengi'],
    color: 'from-pink-500 to-rose-700',
  },
  {
    id: 'custom-print',
    name: 'Kurumsal Logo Baskısı',
    subtitle: 'Marka Kimliği Entegrasyonu',
    emoji: '🏷️',
    desc: "HPL yüzeye veya Seat Cube'lara kurumunuzun logosu, renkleri ve görselleriyle özel baskı. Marka bilinirliğini artırır.",
    tags: ['Tüm Modeller', 'Özel Tasarım', 'Marka'],
    color: 'from-gray-600 to-gray-900',
  },
];

/* ── Renk Seçici ── */
const ColorPicker = () => {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {COLORS.map((c) => (
          <button
            key={c.name}
            title={c.name}
            onClick={() => setSelected(c.name)}
            className={`relative w-9 h-9 rounded-full transition-transform duration-150
                        hover:scale-110 ${c.border ? 'border-2 border-gray-200' : ''}
                        ${selected === c.name ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : ''}`}
            style={c.gradient
              ? { background: c.gradient }
              : { backgroundColor: c.hex }}
          >
            {selected === c.name && (
              <Check className={`w-4 h-4 absolute inset-0 m-auto ${c.hex === '#ffffff' ? 'text-gray-700' : 'text-white'}`} />
            )}
          </button>
        ))}
      </div>
      {selected && (
        <p className="text-sm text-gray-500 mt-3">
          Seçilen: <span className="font-semibold text-gray-800">{selected}</span>
          {selected === 'Özel Renk' && ' — Özel renk talebi için iletişime geçin.'}
        </p>
      )}
    </div>
  );
};

/* ── Aksesuar Kartı ── */
const AccessoryCard = ({ item }) => (
  <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100
                  shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className={`h-32 bg-gradient-to-br ${item.color} flex items-center justify-center`}>
      <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
        {item.emoji}
      </span>
    </div>
    <div className="p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
        {item.subtitle}
      </p>
      <h3 className="font-extrabold text-gray-900 text-lg mb-2">{item.name}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{item.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {item.tags.map((t) => (
          <span key={t} className="text-[11px] font-semibold bg-gray-100 text-gray-600
                                   px-2.5 py-1 rounded-full">
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/* ── Ana Sayfa ── */
const OptionsPage = () => {
  const navigate = useNavigate();

  useSEO({
    title: 'Seçenekler & Aksesuarlar',
    description: 'HPL kaplama seçenekleri, renk paleti, MooBoo motor beceri panoları, Seat Cube, Magic Floor ve LED aydınlatma. OrgaControl Türkiye özelleştirme seçenekleri.',
    canonical: '/secenekler',
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-white border-b border-gray-100 pt-28 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <button onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700
                       transition-colors mb-6 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Ana Sayfaya Dön
          </button>
          <span className="inline-block text-xs font-black uppercase tracking-widest
                           text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
            Seçenekler & Aksesuarlar
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Her Mekâna, Her Markaya{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              Tam Uyum
            </span>
          </h1>
          <p className="text-gray-500 text-base max-w-2xl">
            Kurumunuzun kimliğine, alanınızın tasarımına ve bütçenize göre
            özelleştirilebilen geniş seçenek yelpazesi.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16">

        {/* HPL Kaplama */}
        <section>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Yüzey Kaplamaları</h2>
          <p className="text-gray-500 text-sm mb-6">
            Tüm ürünlerimizde çizilmez, ısıya ve suya dayanıklı HPL kaplama kullanılır.
            Geniş doku ve desen seçenekleriyle mekânınıza mükemmel uyum sağlar.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {HPL_OPTIONS.map((h) => (
              <div key={h.id}
                className="bg-white rounded-2xl p-5 text-center border border-gray-100
                           shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="text-3xl mb-2">{h.emoji}</div>
                <p className="font-bold text-gray-900 text-sm">{h.label}</p>
                <p className="text-xs text-gray-400 mt-1">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Renk Seçici */}
        <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Renk Paleti</h2>
          <p className="text-gray-500 text-sm mb-6">
            Standart renk paletimizden seçin veya kurumsal renk kodunuzu bizimle paylaşın.
          </p>
          <ColorPicker />
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-sm text-blue-700 font-semibold">
              💡 Kurumsal Kimlik Uyarlaması
            </p>
            <p className="text-sm text-blue-600 mt-1">
              Hastane, AVM veya zincir işletmenizin Pantone / RAL renk kodlarına göre
              özel üretim yapılabilir. Minimum sipariş adedi uygulanır.
            </p>
          </div>
        </section>

        {/* Aksesuarlar */}
        <section>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Aksesuarlar & Eklentiler</h2>
          <p className="text-gray-500 text-sm mb-6">
            Sistemlerinizi daha işlevsel, daha eğlenceli ve mekânınıza daha uyumlu hale
            getiren aksesuar seçenekleri.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACCESSORIES.map((a) => (
              <AccessoryCard key={a.id} item={a} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gray-900 rounded-3xl p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Özelleştirilmiş Teklif Alın
          </h2>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            İhtiyaçlarınıza göre hazırlanmış bir çözüm paketi için ekibimizle
            iletişime geçin.
          </p>
          <button
            onClick={() => navigate('/iletisim')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600
                       hover:bg-blue-700 text-white font-semibold text-sm
                       rounded-xl transition-colors">
            Teklif Talep Et <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default OptionsPage;
