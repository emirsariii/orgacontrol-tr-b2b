import React from 'react';
import { Shield, Wrench, Globe, Zap, Award, HeartHandshake } from 'lucide-react';

const REASONS = [
  {
    icon: Shield,
    title: 'Alman Mühendisliği',
    desc: 'Almanya\'da tasarlanan, IP54 hijyen sertifikalı sistemler. Hastane standartlarında dayanıklılık ve kolay dezenfeksiyon.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Wrench,
    title: 'Yerel Servis Güvencesi',
    desc: 'Türkiye genelinde teknik destek ağı. Arıza bildirimi sonrası 48 saat içinde sahada müdahale garantisi.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    icon: Globe,
    title: 'Türkçe İçerik Yönetimi',
    desc: 'Oyun içerikleri Türkçe olarak önceden yüklenmiş. Mevsimlere ve özel günlere göre uzaktan içerik güncellemesi.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: Zap,
    title: '2 m² ile Başlayan Çözümler',
    desc: 'Türkiye\'deki alternatiflerin büyük çoğunluğu geniş eğlence alanları için tasarlanmıştır. Biz en küçük köşeyi bile dönüştürüyoruz.',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: Award,
    title: '5 Yıl Donanım Garantisi',
    desc: 'Tüm Magic Wall ve PlayTable serisi ürünlerde 5 yıl donanım garantisi. Ekran, dokunmatik panel ve iç elektronik dahil.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: HeartHandshake,
    title: 'Anahtar Teslim Proje',
    desc: 'Keşif, tasarım, üretim, kurulum ve eğitim tek çatı altında. Siz sadece lokasyon gösterin, gerisini biz halledelim.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
];

const COMPETITOR_TABLE = [
  { kriter: 'Minimum alan ihtiyacı', biz: '2 m²',       rakip: '15–50 m²' },
  { kriter: 'Hijyen sertifikası',    biz: 'IP54 ✓',      rakip: 'Genellikle yok' },
  { kriter: 'Türkçe içerik',        biz: 'Hazır + güncellenebilir', rakip: 'Sınırlı / yok' },
  { kriter: 'Hedef alan',            biz: 'Bekleme köşesi', rakip: 'Büyük eğlence merkezi' },
  { kriter: 'Garanti',              biz: '5 yıl',        rakip: '1–2 yıl' },
  { kriter: 'Servis süresi',        biz: '48 saat',      rakip: 'Belirsiz' },
];

const WhyUs = () => {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Başlık ── */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em]
                           text-orange-500 bg-orange-50 px-3 py-1 rounded-full mb-4">
            Neden OrgaControl Türkiye?
          </span>
          <h2
            id="why-us-heading"
            className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4"
          >
            Türkiye pazarının ihtiyacını{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              anlayan tek çözüm
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-base text-gray-500 leading-relaxed">
            Türkiye'deki alternatiflerin büyük çoğunluğu geniş eğlence parkları için
            tasarlanmıştır. Biz, bekleme salonları için özel olarak geliştirilmiş,
            hijyenik ve kompakt sistemler sunuyoruz.
          </p>
        </div>

        {/* ── 6 Kart ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {REASONS.map((r) => (
            <div
              key={r.title}
              className="group p-6 rounded-2xl border border-gray-100
                         hover:shadow-lg hover:-translate-y-1
                         transition-all duration-300 bg-white"
            >
              <div className={`w-12 h-12 ${r.bg} rounded-xl flex items-center justify-center mb-4`}>
                <r.icon className={`w-6 h-6 ${r.color}`} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{r.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Rakip Karşılaştırma Tablosu ── */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
          {/* Tablo başlığı */}
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
              Rakip Kıyaslaması — Bekleme Salonu Çözümleri
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-label="OrgaControl Türkiye ile rakip karşılaştırması">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/3">
                    Kriter
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider w-1/3">
                    OrgaControl Türkiye
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-1/3">
                    Türkiye'deki Alternatifler
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {COMPETITOR_TABLE.map((row, i) => (
                  <tr
                    key={row.kriter}
                    className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}
                  >
                    <td className="px-6 py-4 font-medium text-gray-700">{row.kriter}</td>
                    <td className="px-6 py-4 text-blue-700 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                        {row.biz}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{row.rakip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyUs;
