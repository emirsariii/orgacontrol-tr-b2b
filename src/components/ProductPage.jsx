import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, CheckCircle2, ArrowRight } from 'lucide-react';

/**
 * Tüm ürün sayfaları bu şablonu kullanır.
 * Props:
 *   product: { name, tagline, badge, badgeBg, badgeText, accentFrom, accentTo,
 *              description, longDesc, image, alt, features[], specs[], useCases[] }
 */
const ProductPage = ({ product }) => {
  const navigate = useNavigate();

  const gradient = `linear-gradient(135deg, ${product.accentFrom}, ${product.accentTo})`;

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: `linear-gradient(160deg, #f8faff 0%, #fff 60%)` }}
      >
        {/* Dekoratif blob */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl -translate-y-1/2 translate-x-1/3"
          style={{ background: gradient }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Geri butonu */}
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800
                       transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Ana Sayfaya Dön
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Sol — Metin */}
            <div>
              <span className={`inline-block text-xs font-bold uppercase tracking-widest
                                px-3 py-1 rounded-full mb-5 ${product.badgeBg} ${product.badgeText}`}>
                {product.badge}
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                {product.name}
              </h1>

              <p className="text-lg font-semibold mb-4" style={{ color: product.accentFrom }}>
                {product.tagline}
              </p>

              <p className="text-gray-500 leading-relaxed text-[15px] mb-8">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#cta"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                             text-white font-semibold text-sm shadow-md
                             hover:opacity-90 hover:shadow-lg transition-all duration-200"
                  style={{ background: gradient }}
                >
                  Fiyat Teklifi Al
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+902120000000"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                             border-2 border-gray-200 text-gray-700 font-semibold text-sm
                             hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                  Hemen Ara
                </a>
              </div>
            </div>

            {/* Sağ — Görsel */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl blur-2xl opacity-20"
                style={{ background: gradient }}
              />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Detaylı Açıklama ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Ürün Hakkında</h2>
          <p className="text-gray-600 leading-relaxed text-[15px] whitespace-pre-line">
            {product.longDesc}
          </p>
        </div>
      </section>

      {/* ── Özellikler ── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">Temel Özellikler</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {product.features.map((feat) => (
              <div
                key={feat.title}
                className="flex gap-4 p-5 rounded-2xl border border-gray-100
                           hover:shadow-md transition-shadow duration-200"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center
                             flex-shrink-0 text-xl"
                  style={{ background: `${product.accentFrom}18` }}
                >
                  {feat.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 mb-0.5">{feat.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Teknik Özellikler ── */}
      {product.specs?.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Teknik Özellikler</h2>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {product.specs.map((spec, i) => (
                    <tr key={spec.label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}>
                      <td className="px-6 py-3.5 font-semibold text-gray-600 w-2/5">{spec.label}</td>
                      <td className="px-6 py-3.5 text-gray-800">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ── Kullanım Alanları ── */}
      {product.useCases?.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Kullanım Alanları</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {product.useCases.map((uc) => (
                <div
                  key={uc.label}
                  className="flex flex-col items-center text-center p-5 rounded-2xl
                             border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <span className="text-3xl mb-3">{uc.icon}</span>
                  <p className="text-sm font-semibold text-gray-800">{uc.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Bölümü ── */}
      <section id="cta" className="py-20 bg-gray-900 relative overflow-hidden">
        {/* Dekoratif arka plan */}
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: gradient }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">

          <CheckCircle2 className="w-12 h-12 mx-auto mb-5 text-white/40" />

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {product.name} hakkında daha fazla bilgi almak ister misiniz?
          </h2>

          <p className="text-gray-400 text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Uzman satış ekibimiz, kurumunuzun ihtiyaçlarını değerlendirerek size özel çözüm
            önerisi hazırlar. Ücretsiz keşif ve fiyat teklifi için bizimle iletişime geçin.
          </p>

          {/* İletişim kartları */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10">
            <a
              href="tel:+902120000000"
              className="flex items-center gap-4 p-5 bg-white/10 hover:bg-white/15
                         rounded-2xl transition-colors border border-white/10 text-left"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: gradient }}
              >
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Hemen arayın</p>
                <p className="text-white font-bold text-sm">+90 (212) 000 00 00</p>
                <p className="text-xs text-gray-500">Pzt–Cum, 09:00–18:00</p>
              </div>
            </a>

            <a
              href="mailto:info@orgacontrol.com.tr"
              className="flex items-center gap-4 p-5 bg-white/10 hover:bg-white/15
                         rounded-2xl transition-colors border border-white/10 text-left"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: gradient }}
              >
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">E-posta gönderin</p>
                <p className="text-white font-bold text-sm">info@orgacontrol.com.tr</p>
                <p className="text-xs text-gray-500">24 saat içinde dönüş yapılır</p>
              </div>
            </a>
          </div>

          <button
            onClick={() => navigate('/')}
            className="text-sm text-gray-500 hover:text-white transition-colors underline
                       underline-offset-4"
          >
            ← Ana sayfaya dön
          </button>
        </div>
      </section>

    </div>
  );
};

export default ProductPage;
