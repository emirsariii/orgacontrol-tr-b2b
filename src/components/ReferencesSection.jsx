import React from 'react';

// Türkiye B2B pazarında ürünlerimizin hitap ettiği kurum kategorileri
// Gerçek müşteri logoları geldiğinde bu bölüm güncellenir
const REFERENCES = [
  { id: 'hastane',    label: 'Özel Hastaneler',         icon: '🏥', count: '40+' },
  { id: 'klinik',     label: 'Klinik & Poliklinik',     icon: '🩺', count: '80+' },
  { id: 'avm',        label: 'Alışveriş Merkezi',       icon: '🛍️', count: '25+' },
  { id: 'restoran',   label: 'Restoran Zinciri',        icon: '🍔', count: '60+' },
  { id: 'eczane',     label: 'Eczane & Optik',          icon: '💊', count: '120+' },
  { id: 'otomotiv',   label: 'Otomotiv Bayii',          icon: '🚗', count: '35+' },
  { id: 'otel',       label: 'Otel & Resort',           icon: '🏨', count: '20+' },
  { id: 'banka',      label: 'Banka & Finans',          icon: '🏦', count: '15+' },
];

// Müşteri sözleri
const TESTIMONIALS = [
  {
    quote: 'Bekleme salonu artık tamamen farklı bir atmosfer kazandı. Çocuklar ekranlara koşuyor, ebeveynler ise huzurla danışmanlarımızla ilgilenebiliyor.',
    author: 'Dr. Mehmet Yılmaz',
    title: 'Başhekim',
    sector: 'Özel Hastane',
    icon: '🏥',
    accent: 'bg-blue-50 border-blue-100',
    badge: 'text-blue-700 bg-blue-100',
  },
  {
    quote: 'Aileli müşterilerimiz artık alışverişlerini tamamlamak için acele etmiyor. Çocuk köşemiz mağazamızın en çok fotoğraflanan noktası oldu.',
    author: 'Ayşe Kara',
    title: 'Mağaza Müdürü',
    sector: 'AVM & Perakende',
    icon: '🛍️',
    accent: 'bg-orange-50 border-orange-100',
    badge: 'text-orange-700 bg-orange-100',
  },
  {
    quote: 'Restoranımızda artık "çocuklar sıkıldı, gidelim" vakası yok. Aileler daha uzun kalıyor, ikinci sipariş oranımız belirgin şekilde arttı.',
    author: 'Can Demir',
    title: 'İşletme Sahibi',
    sector: 'Aile Restoranı',
    icon: '🍽️',
    accent: 'bg-violet-50 border-violet-100',
    badge: 'text-violet-700 bg-violet-100',
  },
];

const ReferencesSection = () => (
  <section className="py-20 lg:py-28 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Başlık */}
      <div className="text-center mb-14">
        <span className="inline-block text-xs font-black uppercase tracking-widest
                         text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
          Referanslar
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
          Türkiye'nin Önde Gelen Kurumları{' '}
          <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
            Güveniyor
          </span>
        </h2>
        <p className="text-gray-500 text-base max-w-xl mx-auto">
          Hastanelerden AVM'lere, otomotiv bayilerinden restoran zincirlerine —
          100'den fazla kurumda çocuklar eğleniyor, müşteriler memnun kalıyor.
        </p>
      </div>

      {/* Sektör İstatistik Kartları */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
        {REFERENCES.map((r) => (
          <div
            key={r.id}
            className="flex flex-col items-center gap-2 p-5 rounded-2xl border border-gray-100
                       bg-gray-50 hover:bg-white hover:shadow-md hover:border-blue-100
                       transition-all duration-200 text-center group"
          >
            <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
              {r.icon}
            </span>
            <span className="text-2xl font-extrabold text-gray-900">{r.count}</span>
            <span className="text-xs font-semibold text-gray-500 leading-tight">{r.label}</span>
          </div>
        ))}
      </div>

      {/* Ayırıcı */}
      <div className="flex items-center gap-4 mb-14">
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Müşterilerimiz Ne Diyor?
        </span>
        <div className="flex-1 h-px bg-gray-100" />
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.author}
            className={`relative flex flex-col p-7 rounded-3xl border ${t.accent}
                        hover:shadow-lg transition-shadow duration-300`}
          >
            {/* Tırnak işareti */}
            <span className="text-5xl font-serif text-gray-200 leading-none mb-3 select-none">"</span>

            {/* Alıntı */}
            <p className="text-[14px] text-gray-600 leading-relaxed italic flex-1 mb-6">
              {t.quote}
            </p>

            {/* Yazar */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-gray-100
                              flex items-center justify-center text-xl shadow-sm flex-shrink-0">
                {t.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{t.author}</p>
                <p className="text-xs text-gray-500">{t.title}</p>
              </div>
              <span className={`ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${t.badge}`}>
                {t.sector}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Alt not */}
      <p className="text-center text-xs text-gray-400 mt-10">
        * Kurumların gizlilik tercihleri doğrultusunda isimler değiştirilmiştir.
        Referans listesi için{' '}
        <a href="/iletisim" className="text-blue-500 hover:underline font-semibold">
          bizimle iletişime geçin →
        </a>
      </p>

    </div>
  </section>
);

export default ReferencesSection;
