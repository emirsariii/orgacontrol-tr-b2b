import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const IndustryPage = ({
  badge,
  badgeColor,
  title,
  highlight,
  description,
  heroGradient,
  heroIcon,
  benefits,
  useCases,
  stats,
  ctaText = 'Kurumunuz İçin Teklif Alın',
}) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className={`pt-32 pb-20 px-4 ${heroGradient} relative overflow-hidden`}>
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-white/10 pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="text-6xl mb-6">{heroIcon}</div>
          <span className={`inline-block px-4 py-1.5 ${badgeColor} text-xs font-bold uppercase tracking-widest rounded-full mb-5`}>
            {badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 leading-tight">
            {title}{' '}
            <span className="text-white/80">{highlight}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-white/80 text-lg leading-relaxed mb-8">
            {description}
          </p>
          <button
            onClick={() => navigate('/iletisim')}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            {ctaText}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* ── İstatistikler ── */}
      {stats && (
        <section className="py-12 bg-gray-50 border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-3xl font-extrabold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Faydalar ── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Neden OrgaControl?
            </h2>
            <p className="text-gray-500">Kurumunuza özel avantajlar</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className={`w-12 h-12 ${b.bg} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                  {b.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Kullanım Alanları ── */}
      {useCases && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Uygulama Alanları
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {useCases.map((u, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                  <span className="text-2xl flex-shrink-0">{u.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-800">{u.title}</p>
                    <p className="text-sm text-gray-500 mt-1">{u.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Banner ── */}
      <section className={`py-16 px-4 ${heroGradient}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Kurumunuzu Dönüştürmeye Hazır mısınız?
          </h2>
          <p className="text-white/80 mb-8">
            Uzman ekibimiz kurumunuza en uygun çözümü birlikte belirlesin.
          </p>
          <button
            onClick={() => navigate('/iletisim')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            Ücretsiz Danışmanlık Alın
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default IndustryPage;
