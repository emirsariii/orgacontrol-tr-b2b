import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';

const SECTIONS = [
  {
    title: '1. Taraflar ve Kabul',
    content: `Bu Kullanım Koşulları ("Koşullar"), OrgaControl Türkiye ("Şirket", "Biz") ile web sitemizi ziyaret eden veya hizmetlerimizden yararlanan kişiler ("Kullanıcı", "Siz") arasındaki hukuki ilişkiyi düzenler.

Web sitemizi kullanarak bu Koşulları okuduğunuzu, anladığınızı ve kabul ettiğinizi beyan etmiş olursunuz. Bu Koşulları kabul etmiyorsanız web sitemizi kullanmayı bırakmanızı öneririz.`,
  },
  {
    title: '2. Hizmet Kapsamı',
    content: `OrgaControl Türkiye olarak sunduğumuz hizmetler:

• İnteraktif çocuk oyun sistemleri (Magic Wall, MyKidsCorner, Magic PlayTable, Magic Screen) hakkında bilgi ve tanıtım
• Ürünlere ilişkin katalog ve fiyat teklifi talep platformu
• Kurumsal iletişim ve müşteri destek hizmetleri
• Sektöre özel çözüm danışmanlığı

Sunulan bilgiler yalnızca genel bilgilendirme amaçlıdır ve bağlayıcı bir teklif niteliği taşımaz.`,
  },
  {
    title: '3. Kullanıcı Yükümlülükleri',
    content: `Web sitemizi kullanırken aşağıdaki kurallara uymayı kabul edersiniz:

• Yanlış, yanıltıcı veya eksik bilgi vermemek
• Sisteme zarar verici yazılım, virüs veya kötü amaçlı kod göndermemek
• Diğer kullanıcıların kişisel verilerini izinsiz toplamaya veya işlemeye çalışmamak
• Sitemizin güvenlik önlemlerini atlatmaya çalışmamak
• Yürürlükteki mevzuata ve üçüncü kişilerin haklarına aykırı davranmamak
• Ticari amaçlı izinsiz toplu mesaj veya spam göndermemek`,
  },
  {
    title: '4. Fikri Mülkiyet Hakları',
    content: `Web sitemizde yer alan tüm içerikler (metinler, görseller, logolar, tasarımlar, yazılımlar ve diğer materyaller) OrgaControl Türkiye'nin veya lisans verenlerinin fikri mülkiyetindedir ve Türk ve uluslararası fikri mülkiyet hukuku kapsamında korunmaktadır.

Açık yazılı iznimiz olmaksızın içeriklerin kopyalanması, çoğaltılması, dağıtılması veya ticari amaçlı kullanılması yasaktır.`,
  },
  {
    title: '5. Sorumluluk Sınırlaması',
    content: `Şirketimiz, web sitesinin kesintisiz veya hatasız çalışacağını garanti etmez. Aşağıdaki durumlardan doğan zararlardan sorumlu tutulamayız:

• Teknik arızalar veya bakım süreçleri nedeniyle oluşan kesintiler
• Üçüncü taraf sitelere yapılan bağlantılar aracılığıyla uğranılan zararlar
• Kullanıcı hatalarından kaynaklanan sorunlar
• Mücbir sebep halleri (doğal afet, siber saldırı vb.)

Sorumluluğumuz her halükarda yasaların izin verdiği azami ölçüde sınırlıdır.`,
  },
  {
    title: '6. Gizlilik ve Veri Koruma',
    content: `Kişisel verilerinizin işlenmesine ilişkin detaylı bilgi için KVKK Aydınlatma Metni'ni ve Çerez Politikası'nı incelemenizi öneririz. Verileriniz 6698 sayılı KVKK ve Avrupa Genel Veri Koruma Tüzüğü (GDPR) kapsamındaki yükümlülüklerimize uygun şekilde işlenmektedir.`,
  },
  {
    title: '7. Üçüncü Taraf Bağlantıları',
    content: `Web sitemiz, üçüncü taraflara ait web sitelerine bağlantılar içerebilir. Bu bağlantılar yalnızca bilgilendirme amaçlı olup ilgili sitelerin içerik, gizlilik politikaları veya uygulamalarından sorumlu tutulamayız. Herhangi bir üçüncü taraf sitesini ziyaret etmeden önce o sitenin kullanım koşullarını incelemenizi tavsiye ederiz.`,
  },
  {
    title: '8. Değişiklikler',
    content: `Bu Koşulları önceden bildirim yapmaksızın değiştirme hakkını saklı tutarız. Güncellenmiş Koşullar, web sitemizde yayınlandığı tarihten itibaren geçerli olur. Web sitemizi kullanmaya devam etmeniz güncellenmiş Koşulları kabul ettiğiniz anlamına gelir.`,
  },
  {
    title: '9. Uygulanacak Hukuk ve Yetki',
    content: `Bu Koşullar Türk Hukuku'na tabidir. Bu Koşullardan doğan anlaşmazlıklarda İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.`,
  },
  {
    title: '10. İletişim',
    content: `Bu Koşullarla ilgili sorularınız için:

E-posta: info@orgacontrol.com.tr
Adres: Örnek Mah. Demo Cad. No:1, İstanbul, Türkiye
Telefon: +90 212 000 00 00

Yanıtlarımız iş günleri içinde en geç 5 gün içinde iletilecektir.`,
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
        ? <ChevronUp className="w-5 h-5 text-violet-600 flex-shrink-0" />
        : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
    </button>
    {isOpen && (
      <div className="px-6 pb-6 pt-2 bg-white border-t border-gray-50">
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{content}</p>
      </div>
    )}
  </div>
);

const KullanimKosullariPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-gray-50">
      {/* Hero */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-violet-700 via-violet-600 to-purple-600 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <span className="inline-block px-4 py-1.5 bg-white/20 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4">
            Yasal Bilgilendirme
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Kullanım Koşulları
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Web sitemizi ve hizmetlerimizi kullanırken geçerli olan kurallar ve koşullar hakkında bilgi edinebilirsiniz.
          </p>
          <p className="text-white/60 text-sm mt-4">Son güncelleme: Ocak 2025</p>
        </div>
      </section>

      {/* Özet Kartları */}
      <section className="max-w-4xl mx-auto px-4 pt-14 pb-8">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '✅', title: 'Adil Kullanım', desc: 'Sitemizi dürüst ve etik bir şekilde kullanın.' },
            { icon: '🔒', title: 'Güvenlik', desc: 'Kişisel verileriniz KVKK kapsamında korunur.' },
            { icon: '⚖️', title: 'Türk Hukuku', desc: 'Tüm anlaşmazlıklarda Türk Hukuku geçerlidir.' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{item.icon}</div>
              <p className="font-bold text-gray-800 mb-1">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Accordion */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <div className="space-y-3">
          {SECTIONS.map((s, i) => (
            <AccordionItem
              key={i}
              title={s.title}
              content={s.content}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        <div className="mt-10 bg-violet-50 border border-violet-100 rounded-2xl p-6">
          <p className="text-sm font-semibold text-violet-800 mb-2">📄 Sorularınız mı var?</p>
          <p className="text-sm text-violet-700">
            Kullanım Koşulları hakkında sorularınız için:{' '}
            <a href="mailto:info@orgacontrol.com.tr" className="font-bold underline">
              info@orgacontrol.com.tr
            </a>{' '}
            adresine yazabilirsiniz.
          </p>
        </div>
      </section>
    </div>
  );
};

export default KullanimKosullariPage;
