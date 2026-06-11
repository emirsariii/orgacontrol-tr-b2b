import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import healthcareImg   from '../assets/usecase-healthcare.png';
import retailImg       from '../assets/usecase-retail.png';
import hospitalityImg  from '../assets/usecase-hospitality.png';

const CASES = [
  {
    sector: 'Sağlık',
    sub: 'Hastane & Klinik',
    icon: '🏥',
    href: '/endustriler/hastaneler',
    image: healthcareImg,
    gradient: 'from-blue-600 to-blue-400',
    accentColor: '#2563EB',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-700',
    description:
      'Küçük hastalar için keyifli bir bekleme deneyimi — büyükler için huzur. Dokunmatik oyun sistemlerimiz, çocukların muayene stresini azaltır; ebeveynler danışmanlara daha odaklı katılır. Kompakt kliniklerden büyük üniversite hastanelerine kadar her ölçekte çözüm sunuyoruz.',
    highlights: ['IP54 Hijyen Sertifikası', 'Sessiz & Compact Tasarım', 'Antibakteriyel Yüzey'],
  },
  {
    sector: 'Perakende',
    sub: 'AVM & Mağaza',
    icon: '🛍️',
    href: '/endustriler/alisveris',
    image: retailImg,
    gradient: 'from-orange-500 to-amber-400',
    accentColor: '#f97316',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-700',
    description:
      'Bekleme eğlenceye dönüşünce alışveriş uzar. Araştırmalar gösteriyor: çocukların eğlenceli vakit geçirdiğini gören ebeveynler mağazada daha uzun kalıyor ve daha fazla harcıyor. Interaktif oyun köşelerimiz, mağazanızı "çocuk dostu" markanın sembolü hâline getirir.',
    highlights: ['Satış Süresini Uzatır', 'Marka Bilinirliği', 'Sosyal Medya Paylaşımı'],
  },
  {
    sector: 'Konaklama',
    sub: 'Restoran & Otel',
    icon: '🍽️',
    href: '/endustriler/restoran',
    image: hospitalityImg,
    gradient: 'from-violet-600 to-purple-400',
    accentColor: '#7c3aed',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-700',
    description:
      'İster yoğun trafikli bir fast-food zinciri, ister zarif bir fine-dining restoran olsun — interaktif oyun köşelerimiz her içmekân tasarımına uyum sağlar. Çocuklar eğlenirken masada huzur hâkim olur; aileler restoranınızı tekrar tercih eder.',
    highlights: ['Masa Başı Süresini Artırır', 'Her Dekorasyona Uyumlu', 'Tekrar Tercih'],
  },
];

// ─── Görsel ──────────────────────────────────────────────────────────────────
const CaseVisual = ({ image, gradient, icon, sector, alt }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
      {!imgError ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500
                     group-hover:scale-105"
        />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <div className="text-center">
            <div className="text-7xl mb-3">{icon}</div>
            <p className="text-white/80 text-sm font-semibold">{sector}</p>
          </div>
        </div>
      )}
      {/* Hafif üst karartma — badge okunurluğu için */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
    </div>
  );
};

// ─── Tek Kart ─────────────────────────────────────────────────────────────────
const CaseCard = ({ c, index }) => {
  const navigate = useNavigate();

  return (
    <article
      className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100
                 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Görsel */}
      <div className="relative overflow-hidden rounded-t-3xl">
        <CaseVisual
          image={c.image}
          gradient={c.gradient}
          icon={c.icon}
          sector={c.sector}
          alt={`${c.sector} — ${c.sub} için interaktif çocuk oyun sistemi`}
        />
        {/* Sektör etiketi */}
        <div className="absolute top-4 left-4 flex flex-col gap-1">
          <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${c.badgeBg} ${c.badgeText}`}>
            {c.sector}
          </span>
          <span className="text-[11px] font-semibold text-white bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {c.sub}
          </span>
        </div>
      </div>

      {/* İçerik */}
      <div className="flex flex-col flex-1 p-6">
        <p className="text-[14px] text-gray-500 leading-relaxed mb-5 flex-1">
          {c.description}
        </p>

        {/* Highlight pilleri */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {c.highlights.map((h) => (
            <span
              key={h}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: `${c.accentColor}15`, color: c.accentColor }}
            >
              ✓ {h}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate(c.href)}
          className="inline-flex items-center gap-1.5 text-sm font-bold
                     group-hover:gap-3 transition-all duration-200"
          style={{ color: c.accentColor }}
        >
          Daha Fazla Bilgi
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────
const UseCasesSection = () => (
  <section className="py-20 lg:py-28 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Başlık */}
      <div className="text-center mb-14">
        <span className="inline-block text-xs font-black uppercase tracking-widest
                         text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
          Kullanım Alanları
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Mutlu Çocuk,{' '}
          <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
            Memnun Müşteri!
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 text-base sm:text-lg leading-relaxed">
          Yıllara dayanıklı, yoğun ticari ortamlar için tasarlandı. Tak, çalıştır —
          çocuklara keyif, ebeveynlere huzur, size kazanç.
        </p>
      </div>

      {/* Kartlar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {CASES.map((c, i) => (
          <CaseCard key={c.sector} c={c} index={i} />
        ))}
      </div>

    </div>
  </section>
);

export default UseCasesSection;
