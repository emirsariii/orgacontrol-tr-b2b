import React, { useState } from 'react';
import { Cookie, ChevronDown, ChevronUp } from 'lucide-react';

const COOKIE_TYPES = [
  {
    name: 'Zorunlu Çerezler',
    badge: 'Her zaman aktif',
    badgeColor: 'bg-green-100 text-green-700',
    desc: 'Bu çerezler web sitesinin temel işlevleri için gereklidir ve devre dışı bırakılamazlar. Genellikle yalnızca sizin tarafınızdan yapılan ve bir hizmet talebine denk gelen işlemlere (gizlilik tercihlerinizi ayarlamak, oturum açmak veya formları doldurmak gibi) karşılık olarak ayarlanırlar.',
    examples: ['Oturum çerezleri', 'CSRF koruma çerezleri', 'Yük dengeleme çerezleri'],
  },
  {
    name: 'Performans Çerezleri',
    badge: 'İsteğe bağlı',
    badgeColor: 'bg-blue-100 text-blue-700',
    desc: 'Bu çerezler ziyaretçilerin web sitemizi nasıl kullandığını anlamamıza yardımcı olmak için ziyaret sayısını ve trafik kaynaklarını saymamızı sağlar. Hangi sayfaların en popüler olduğunu ve en az ziyaret edilen sayfaları öğrenmemize yardımcı olurlar.',
    examples: ['Google Analytics', 'Hotjar ısı haritaları', 'Sayfa yükleme süreleri'],
  },
  {
    name: 'İşlevsellik Çerezleri',
    badge: 'İsteğe bağlı',
    badgeColor: 'bg-purple-100 text-purple-700',
    desc: 'Bu çerezler web sitesinin gelişmiş işlevsellik ve kişiselleştirme sunmasını sağlar. Bunlar bizim tarafımızdan veya sayfalarımıza hizmetler eklemiş olan üçüncü taraf sağlayıcılar tarafından belirlenebilir.',
    examples: ['Dil tercihleri', 'Bölge/lokasyon ayarları', 'Kullanıcı arayüzü tercihleri'],
  },
  {
    name: 'Pazarlama Çerezleri',
    badge: 'İsteğe bağlı',
    badgeColor: 'bg-orange-100 text-orange-700',
    desc: 'Bu çerezler reklam ortaklarımız tarafından sitemiz aracılığıyla ayarlanabilir. Bu şirketler tarafından ilgi alanlarınızın bir profilini oluşturmak ve diğer sitelerde size ilgili reklamlar göstermek için kullanılabilirler.',
    examples: ['Google Ads çerezleri', 'Meta Pixel', 'LinkedIn Insight Tag'],
  },
];

const SECTIONS = [
  {
    title: '1. Çerez Nedir?',
    content: `Çerezler (cookies), web sitesi sunucusu tarafından tarayıcınıza gönderilen ve bilgisayarınızda ya da mobil cihazınızda saklanan küçük metin dosyalarıdır. Web sitemizi ziyaret ettiğinizde çerezler, kullanıcı tercihlerinizi hatırlamak ve deneyiminizi kişiselleştirmek amacıyla kullanılabilir.`,
  },
  {
    title: '2. Hangi Çerezleri Kullanıyoruz?',
    content: `Sitemizde oturum çerezleri (tarayıcı kapatıldığında silinen) ve kalıcı çerezler (belirli bir süre cihazınızda kalan) olmak üzere iki tür çerez kullanmaktayız. Ayrıca birinci taraf çerezleri (doğrudan sitemiz tarafından yerleştirilen) ve üçüncü taraf çerezleri (analitik ve reklam ortaklarımız tarafından yerleştirilen) de sitemizde bulunmaktadır.`,
  },
  {
    title: '3. Çerezleri Nasıl Kontrol Edebilirsiniz?',
    content: `Tarayıcı ayarlarınızı değiştirerek çerezleri reddedebilir veya çerez yerleştirildiğinde uyarı alabilirsiniz. Ancak zorunlu çerezleri devre dışı bırakmanız halinde sitemizin bazı bölümleri düzgün çalışmayabilir.

Tarayıcı çerez ayarları için:
• Google Chrome: Ayarlar > Gizlilik ve Güvenlik > Çerezler
• Mozilla Firefox: Tercihler > Gizlilik ve Güvenlik > Çerezler
• Safari: Tercihler > Gizlilik > Çerezleri Engelle
• Microsoft Edge: Ayarlar > Gizlilik, Arama ve Hizmetler > Çerezler`,
  },
  {
    title: '4. Üçüncü Taraf Çerezleri',
    content: `Sitemizde analitik ve pazarlama amaçlı üçüncü taraf çerezleri kullanılmaktadır. Bu çerezler ilgili üçüncü tarafların gizlilik politikalarına tabidir. Google Analytics çerezleri için Google'ın gizlilik politikasını incelemenizi öneririz.`,
  },
  {
    title: '5. Politika Güncellemeleri',
    content: `Bu Çerez Politikası zaman zaman güncellenebilir. Değişiklikler bu sayfa üzerinden duyurulacak ve güncellenmiş politika yayınlandığı tarihten itibaren geçerli olacaktır. Politikayı düzenli olarak kontrol etmenizi öneririz.`,
  },
];

const AccordionItem = ({ title, content, isOpen, onClick }) => (
  <div className="border border-gray-100 rounded-2xl overflow-hidden">
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 transition-colors text-left"
    >
      <span className="font-semibold text-gray-800 text-sm sm:text-base">{title}</span>
      {isOpen
        ? <ChevronUp className="w-5 h-5 text-amber-500 flex-shrink-0" />
        : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
    </button>
    {isOpen && (
      <div className="px-6 pb-6 pt-2 bg-white border-t border-gray-50">
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{content}</p>
      </div>
    )}
  </div>
);

const CerezPolitikasiPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-gray-50">
      {/* Hero */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-amber-500 via-orange-500 to-amber-400 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Cookie className="w-8 h-8 text-white" />
          </div>
          <span className="inline-block px-4 py-1.5 bg-white/20 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4">
            Yasal Bilgilendirme
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Çerez Politikası
          </h1>
          <p className="text-white/85 text-lg max-w-2xl mx-auto">
            Web sitemizde kullandığımız çerezler ve bunları nasıl yönetebileceğiniz hakkında bilgi edinebilirsiniz.
          </p>
          <p className="text-white/60 text-sm mt-4">Son güncelleme: Ocak 2025</p>
        </div>
      </section>

      {/* Çerez Türleri */}
      <section className="max-w-4xl mx-auto px-4 pt-14 pb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Çerez Kategorileri</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {COOKIE_TYPES.map((ct, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <p className="font-bold text-gray-800 text-sm">{ct.name}</p>
                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${ct.badgeColor}`}>
                  {ct.badge}
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">{ct.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {ct.examples.map((ex, j) => (
                  <span key={j} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accordion */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Detaylı Bilgi</h2>
        <div className="space-y-3">
          {SECTIONS.map((s, i) => (
            <AccordionItem
              key={i}
              title={s.title}
              content={s.content}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <div className="mt-10 bg-amber-50 border border-amber-100 rounded-2xl p-6">
          <p className="text-sm font-semibold text-amber-800 mb-2">🍪 Çerez Tercihlerinizi Yönetin</p>
          <p className="text-sm text-amber-700">
            Zorunlu çerezler dışındaki tüm çerezleri tarayıcı ayarlarınızdan yönetebilirsiniz. Sorularınız için:{' '}
            <a href="mailto:info@orgacontrol.com.tr" className="font-bold underline">
              info@orgacontrol.com.tr
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default CerezPolitikasiPage;
