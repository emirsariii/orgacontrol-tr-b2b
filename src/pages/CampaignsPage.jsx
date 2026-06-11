import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Tag, CheckCircle, Zap } from 'lucide-react';
import useSEO from '../hooks/useSEO';

const CAMPAIGNS = [
  {
    id: 1,
    badge: '🔥 Çok Satan',
    badgeColor: 'bg-red-100 text-red-700',
    title: 'Hastane Başlangıç Paketi',
    subtitle: 'Oyun Duvarı + Kurulum + 1 Yıl Bakım',
    desc: 'Bekleme alanınızı hemen dönüştürün. Kurulum dahil, ilk yıl bakım ücretsiz. Sağlık sektörüne özel fiyatlandırma.',
    features: [
      '1× Oyun Duvarı (43" veya 55")',
      'Profesyonel kurulum dahil',
      '1 yıl ücretsiz bakım & teknik destek',
      'Türkçe içerik paketi',
      'IP54 hijyen sertifikası',
    ],
    accentFrom: '#2563EB',
    accentTo: '#1d4ed8',
    tag: 'Sağlık Sektörü',
    tagColor: 'bg-blue-50 text-blue-700',
    highlight: true,
  },
  {
    id: 2,
    badge: '⭐ Önerilen',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    title: 'AVM Çocuk Köşesi Paketi',
    subtitle: 'Oyun Köşesi + Seat Cube + Logo Baskısı',
    desc: 'Mağazanıza veya AVM alanınıza entegre, markanızla uyumlu tam donanımlı çocuk köşesi paketi.',
    features: [
      '1× Oyun Köşesi (entegre oturmalı)',
      '4 adet eşleşen Seat Cube',
      'Kurumsal logo baskısı',
      '1 yıl bakım dahil',
      'Renk özelleştirme',
    ],
    accentFrom: '#f97316',
    accentTo: '#ea580c',
    tag: 'Perakende & AVM',
    tagColor: 'bg-orange-50 text-orange-700',
    highlight: false,
  },
  {
    id: 3,
    badge: '💰 Ekonomik',
    badgeColor: 'bg-green-100 text-green-700',
    title: 'Hızlı Başlangıç',
    subtitle: 'Dokunmatik Ekran — Tak & Çalıştır',
    desc: 'En düşük yatırımla hızlı dijital dönüşüm. Mevcut mobilyanıza entegre edin, aynı gün aktif edin.',
    features: [
      '1× Dokunmatik Ekran (22" veya 27")',
      'VESA montaj kiti dahil',
      'Yarım günde kurulum',
      'Türkçe içerik hazır',
      '5 yıl garanti',
    ],
    accentFrom: '#16a34a',
    accentTo: '#15803d',
    tag: 'Her Sektör',
    tagColor: 'bg-green-50 text-green-700',
    highlight: false,
  },
  {
    id: 4,
    badge: '🏆 Premium',
    badgeColor: 'bg-violet-100 text-violet-700',
    title: 'Çok Noktalı Kurumsal Paket',
    subtitle: '3+ Şube — Toplu İndirim',
    desc: '3 veya daha fazla şube/lokasyona aynı anda kurulum yapan kurumsal müşterilerimize özel toplu fiyatlandırma.',
    features: [
      '3+ lokasyon kurulumu',
      'Tüm serilerden özgür kombinasyon',
      'Merkezi içerik yönetimi',
      'Öncelikli teknik destek',
      'Özel fiyatlandırma',
    ],
    accentFrom: '#7c3aed',
    accentTo: '#6d28d9',
    tag: 'Kurumsal',
    tagColor: 'bg-violet-50 text-violet-700',
    highlight: false,
  },
];

const CampaignCard = ({ c }) => {
  const navigate = useNavigate();

  return (
    <div className={`relative bg-white rounded-3xl border overflow-hidden flex flex-col
                    transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                    ${c.highlight
                      ? 'border-blue-300 shadow-blue-100 shadow-lg ring-2 ring-blue-500 ring-opacity-30'
                      : 'border-gray-100 shadow-sm'}`}>

      {/* Önerilen rozeti */}
      {c.highlight && (
        <div className="absolute top-0 left-0 right-0 flex justify-center">
          <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs
                           font-bold px-4 py-1 rounded-b-xl shadow">
            ⭐ En Popüler Seçim
          </span>
        </div>
      )}

      {/* Başlık alanı */}
      <div className="p-7 pt-9">
        <div className="flex items-center gap-2 mb-4">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${c.badgeColor}`}>
            {c.badge}
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.tagColor}`}>
            {c.tag}
          </span>
        </div>

        <h3 className="text-xl font-extrabold text-gray-900 mb-1">{c.title}</h3>
        <p className="text-sm font-semibold text-gray-500 mb-3">{c.subtitle}</p>
        <p className="text-sm text-gray-500 leading-relaxed">{c.desc}</p>
      </div>

      {/* Özellikler */}
      <div className="px-7 pb-5 flex-1">
        <div className="border-t border-gray-100 pt-5 space-y-2.5">
          {c.features.map((f) => (
            <div key={f} className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: c.accentFrom }} />
              <span className="text-sm text-gray-600">{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Fiyat alanı */}
      <div className="px-7 pb-7">
        <div className="bg-gray-50 rounded-2xl p-4 mb-4 text-center">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">
            Fiyat Bilgisi
          </p>
          <p className="text-sm text-gray-600">
            Kurumunuza özel teklif için iletişime geçin
          </p>
        </div>

        <button
          onClick={() => navigate('/iletisim')}
          className="w-full py-3 rounded-xl font-bold text-sm text-white
                     hover:opacity-90 hover:shadow-lg active:scale-95
                     transition-all duration-200 flex items-center justify-center gap-2"
          style={{ background: `linear-gradient(135deg, ${c.accentFrom}, ${c.accentTo})` }}
        >
          Teklif Al <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const CampaignsPage = () => {
  const navigate = useNavigate();

  useSEO({
    title: 'Kampanyalar & Özel Teklifler',
    description: 'Hastane, AVM, restoran ve kurumsal müşterilere özel paket fiyatlar. Kiralama modeli ve özel teklif seçenekleri. OrgaControl Türkiye.',
    canonical: '/kampanyalar',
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

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block text-xs font-black uppercase tracking-widest
                             text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Özel Teklifler
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold
                             text-orange-700 bg-orange-50 px-3 py-1 rounded-full">
              <Zap className="w-3 h-3" /> Sınırlı Süre
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Kurumunuza Özel{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              Hazır Paketler
            </span>
          </h1>
          <p className="text-gray-500 text-base max-w-2xl">
            Sektörünüze ve ihtiyacınıza göre hazırlanmış paket çözümler.
            Tüm paketler kurulum ve ilk yıl teknik destek dahildir.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

        {/* Kartlar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {CAMPAIGNS.map((c) => <CampaignCard key={c.id} c={c} />)}
        </div>

        {/* Kiralama seçeneği */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center
                            flex-shrink-0 text-3xl">
              📅
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-extrabold text-gray-900">Kiralama Modeli</h3>
                <span className="text-xs font-bold bg-teal-100 text-teal-700 px-2.5 py-1 rounded-full">
                  Yeni
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Satın alma yerine aylık sabit ücretli kiralama modelimizle başlayın.
                Kurulum, bakım ve içerik güncellemesi pakete dahildir. Bütçe planlaması
                yapan kurumlar için ideal çözüm.
              </p>
            </div>
            <button
              onClick={() => navigate('/iletisim')}
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-blue-600
                         hover:bg-blue-700 text-white font-semibold text-sm rounded-xl
                         transition-colors whitespace-nowrap">
              Detay Al <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Özel teklif CTA */}
        <div className="bg-gray-900 rounded-3xl p-10 text-center">
          <div className="text-4xl mb-4">🤝</div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Listede Olmayan Bir İhtiyaç mı Var?
          </h2>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            Her kurum farklıdır. Alanınızı, bütçenizi ve hedeflerinizi paylaşın —
            size özel bir paket oluşturalım.
          </p>
          <button
            onClick={() => navigate('/iletisim')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600
                       hover:bg-blue-700 text-white font-semibold text-sm
                       rounded-xl transition-colors">
            Özel Teklif Talep Et <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default CampaignsPage;
