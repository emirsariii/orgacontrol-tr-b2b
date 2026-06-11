import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Globe, Award, Users, Wrench } from 'lucide-react';
import useSEO from '../hooks/useSEO';

const STATS = [
  { icon: '🌍', value: '30+', label: 'Ülkede Aktif' },
  { icon: '📦', value: '500+', label: 'Kurulum' },
  { icon: '⭐', value: '%98', label: 'Müşteri Memnuniyeti' },
  { icon: '🛡️', value: '5 Yıl', label: 'Donanım Garantisi' },
];

const VALUES = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Avrupa Kalitesi, Türkiye Hizmeti',
    desc: 'Almanya merkezli OrgaControl GmbH\'nin Türkiye distribütörüyüz. Avrupa üretim standartlarındaki ürünleri, yerel teknik servis ve içerik desteğiyle sunuyoruz.',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Pedagojik Sorumluluk',
    desc: 'Maria Montessori\'nin "ortamı çocuğa uyarla" felsefesinden ilham alan ürünlerimiz; şiddetten uzak, dil bağımsız ve yaş uyumlu eğitici içerikler sunar.',
    color: 'text-orange-600 bg-orange-50',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Yalnızca Kurumsal Satış',
    desc: 'Bireysel satış yapmıyoruz. Sadece şirketler, hastaneler, AVM\'ler ve diğer kurumsal müşterilere hizmet veriyoruz. Bu sayede her kuruma özel çözüm sunabiliyoruz.',
    color: 'text-violet-600 bg-violet-50',
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: 'Tam Servis Desteği',
    desc: 'Kurulum, teknik servis, içerik güncelleme ve yıllık bakım hizmetleri yerel ekibimiz tarafından yürütülür. Satış sonrası destek garanti kapsamındadır.',
    color: 'text-teal-600 bg-teal-50',
  },
];

const TIMELINE = [
  { year: '2008', event: 'OrgaControl GmbH, Almanya\'da kuruldu' },
  { year: '2012', event: 'İlk Magic Wall serisi piyasaya sürüldü' },
  { year: '2016', event: 'Avrupa\'da 10 ülkeye ihracat başladı' },
  { year: '2019', event: 'Magic PlayTable ve MyKidsCorner serileri eklendi' },
  { year: '2022', event: 'OrgaControl Türkiye distribütörlüğü başladı' },
  { year: '2024', event: '30+ ülkede 500+ aktif kurulum' },
];

const AboutPage = () => {
  const navigate = useNavigate();

  useSEO({
    title: 'Hakkımızda',
    description: 'OrgaControl Türkiye hakkında. Almanya merkezli OrgaControl GmbH’nin Türkiye distribütörü olarak interaktif çocuk oyun sistemleri sunuyoruz.',
    canonical: '/hakkimizda',
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="bg-white border-b border-gray-100 pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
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
            Hakkımızda
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Beklemeyi Eğlenceye,<br />
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              Müşteriyi Sadakate Dönüştürüyoruz
            </span>
          </h1>
          <p className="text-gray-500 text-base leading-relaxed max-w-2xl">
            OrgaControl Türkiye olarak, Almanya merkezli OrgaControl GmbH'nin interaktif
            çocuk oyun sistemlerini Türkiye'nin kurumsal pazarına sunuyoruz. Hastaneler,
            AVM'ler, restoranlar ve daha fazlası için bekleme alanlarını değere dönüştürüyoruz.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">

        {/* İstatistikler */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm"
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl font-extrabold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-500 font-semibold mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Misyon */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 text-white">
          <div className="text-4xl mb-4">💡</div>
          <blockquote className="text-xl sm:text-2xl font-bold leading-snug mb-4 italic">
            "Ortam çocuğa uyum sağlamalıdır — çocuk ortama değil."
          </blockquote>
          <p className="text-blue-200 text-sm font-semibold">— Maria Montessori'den ilham</p>
          <p className="text-blue-100 text-sm mt-4 leading-relaxed">
            Bu felsefe, ürünlerimizin tasarım sürecinde rehber olmuştur. Her ürün,
            çocukların doğal meraklarını besleyen, güvenli ve pedagojik açıdan onaylanmış
            içeriklerle donatılmıştır.
          </p>
        </div>

        {/* Değerlerimiz */}
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Neden OrgaControl?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm
                           hover:shadow-md transition-shadow duration-200"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${v.color}`}>
                  {v.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Zaman Çizelgesi */}
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8">Tarihçemiz</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
            <div className="space-y-6 pl-12">
              {TIMELINE.map((t, i) => (
                <div key={t.year} className="relative">
                  <div className="absolute -left-[36px] w-8 h-8 rounded-full bg-white border-2
                                  border-blue-500 flex items-center justify-center shadow-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                    <span className="text-xs font-black text-blue-600 uppercase tracking-widest">
                      {t.year}
                    </span>
                    <p className="text-gray-700 font-semibold text-sm mt-1">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gray-900 rounded-3xl p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Kurumunuz İçin Çözüm Bulalım
          </h2>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            Ücretsiz keşif ziyareti veya online demo için ekibimizle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/iletisim')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600
                         hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-colors"
            >
              İletişime Geç <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/katalog')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10
                         hover:bg-white/15 text-white font-semibold text-sm rounded-xl
                         border border-white/10 transition-colors"
            >
              Kataloğu İncele
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
