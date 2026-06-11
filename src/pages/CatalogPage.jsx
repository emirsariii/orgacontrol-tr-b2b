import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Mail } from 'lucide-react';
import magicWallImg      from '../assets/products/magic-wall.png';
import myKidsCornerImg   from '../assets/products/mykidscorner.png';
import magicPlayTableImg from '../assets/products/magic-playtable.png';
import magicScreenImg    from '../assets/products/magic-screen.png';

const PRODUCTS = [
  {
    href: '/urunler/magic-wall',
    name: 'Oyun Duvarı',
    badge: 'Duvar Çözümü',
    tagline: 'Duvara monte, sıfır ayak izi.',
    desc: 'Hastane, klinik ve ofis bekleme alanları için duvara monte interaktif oyun panelleri. IP54 hijyen sertifikalı, 32″–65″ ekran seçenekleri.',
    image: magicWallImg,
    alt: 'Oyun Duvarı — duvara monte interaktif oyun paneli',
    accentFrom: '#2563EB',
    accentTo: '#1d4ed8',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-700',
    features: ['Duvara flush montaj', 'IP54 hijyen sertifikası', '32″ – 65″ ekran'],
  },
  {
    href: '/urunler/mykidscorner',
    name: 'Oyun Köşesi',
    badge: 'Köşe Çözümü',
    tagline: 'Anahtar teslim, tak çalıştır.',
    desc: 'Oturma birimi ve interaktif ekranı tek modülde birleştiren, kurulum gerektirmeyen oyun köşesi çözümü.',
    image: myKidsCornerImg,
    alt: 'Oyun Köşesi — entegre oturma birimli oyun köşesi',
    accentFrom: '#f97316',
    accentTo: '#ea580c',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-700',
    features: ['Entegre oturma birimi', 'Modüler genişleme', 'Kolay temizleme'],
  },
  {
    href: '/urunler/magic-playtable',
    name: 'Oyun Masası',
    badge: 'Grup Deneyimi',
    tagline: 'Birden fazla çocuk, tek deneyim.',
    desc: '360° erişimli, 10 nokta çoklu dokunuş teknolojisiyle hem çocuklar hem ebeveynler için tasarlanmış dijital oyun masası.',
    image: magicPlayTableImg,
    alt: 'Oyun Masası — çok dokunuşlu dijital oyun masası',
    accentFrom: '#7c3aed',
    accentTo: '#6d28d9',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-700',
    features: ['10 nokta çoklu dokunuş', '360° erişim', 'Temperli cam yüzey'],
  },
  {
    href: '/urunler/magic-screen',
    name: 'Dokunmatik Ekran',
    badge: 'Entegrasyon',
    tagline: 'Mevcut mobilyanıza dijital güç.',
    desc: 'Yapısal tadilat gerektirmeden mevcut mobilya veya duvarlara entegre edilebilen en ekonomik giriş çözümü.',
    image: magicScreenImg,
    alt: 'Dokunmatik Ekran — mobilyaya entegre dokunmatik ekran',
    accentFrom: '#0d9488',
    accentTo: '#0f766e',
    badgeBg: 'bg-teal-100',
    badgeText: 'text-teal-700',
    features: ['VESA uyumlu montaj', 'Gizli kablo', 'En ekonomik seçenek'],
  },
];

const CatalogPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="bg-white border-b border-gray-100 pt-28 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700
                       transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Ana Sayfaya Dön
          </button>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest
                               text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
                Ürün Kataloğu
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                Tüm Ürün Serilerimiz
              </h1>
              <p className="mt-2 text-gray-500 text-base">
                Kurumunuza en uygun çözümü seçin — detaylar için kartlara tıklayın.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a
                href="tel:+902120000000"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
                           border border-gray-200 text-sm font-semibold text-gray-600
                           hover:bg-gray-50 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Ara
              </a>
              <a
                href="mailto:info@orgacontrol.com.tr"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
                           bg-blue-600 text-white text-sm font-semibold
                           hover:bg-blue-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Fiyat Teklifi Al
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Ürün Kartları ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PRODUCTS.map((p) => (
            <article
              key={p.href}
              onClick={() => navigate(p.href)}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100
                         shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer
                         transition-all duration-300 flex flex-col"
            >
              {/* Görsel */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500
                             group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase
                                  tracking-widest px-2.5 py-1 rounded-full
                                  ${p.badgeBg} ${p.badgeText}`}>
                  {p.badge}
                </span>
              </div>

              {/* İçerik */}
              <div className="flex flex-col flex-1 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">{p.name}</h2>
                <p className="text-sm font-semibold mb-3" style={{ color: p.accentFrom }}>
                  {p.tagline}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">{p.desc}</p>

                {/* Özellik pilleri */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.features.map((f) => (
                    <span key={f} className="text-[11px] font-medium text-gray-500
                                            bg-gray-100 px-2.5 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div
                  className="inline-flex items-center gap-2 text-sm font-semibold
                             group-hover:gap-3 transition-all duration-200"
                  style={{ color: p.accentFrom }}
                >
                  Detayları İncele
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Alt CTA */}
        <div className="mt-12 bg-white rounded-2xl border border-gray-100 shadow-sm p-8
                        flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-bold text-gray-900 mb-1">Hangi ürünün size uygun olduğundan emin değil misiniz?</p>
            <p className="text-sm text-gray-500">Uzmanlarımız kurumunuzu değerlendirip en doğru seriyi önerir.</p>
          </div>
          <a
            href="tel:+902120000000"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3
                       bg-gradient-to-r from-blue-600 to-blue-700 text-white
                       font-semibold text-sm rounded-xl hover:opacity-90 transition-opacity
                       shadow-md hover:shadow-lg"
          >
            <Phone className="w-4 h-4" />
            Ücretsiz Danışmanlık Al
          </a>
        </div>
      </div>

    </div>
  );
};

export default CatalogPage;
