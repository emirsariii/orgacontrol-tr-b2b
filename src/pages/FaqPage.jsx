import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Phone, Mail } from 'lucide-react';

const FAQS = [
  {
    category: 'Genel',
    items: [
      {
        q: 'OrgaControl Türkiye kimdir, ne iş yapar?',
        a: 'OrgaControl Türkiye, bekleme alanlarını çocuklar için güvenli, hijyenik ve eğlenceli dijital oyun bölgelerine dönüştüren B2B çözümler sunar. Hastane, AVM, otomotiv bayii ve restoran gibi kurumların müşteri memnuniyetini artırmak amacıyla interaktif dokunmatik ekran sistemleri temin eder, kurar ve bakımını üstlenir.',
      },
      {
        q: 'Ürünleriniz Türkiye\'de mi üretiliyor?',
        a: 'Ürünlerimiz Avrupa kaynaklı üretim altyapısına sahiptir. Türkiye\'deki kurulum, teknik servis ve içerik yönetimi operasyonlarımız tamamen yerel ekibimiz tarafından yürütülmektedir.',
      },
      {
        q: 'Hangi sektörlere hizmet veriyorsunuz?',
        a: 'Başlıca hizmet verdiğimiz sektörler: Hastaneler ve klinikler, AVM ve perakende mağazalar, otomotiv bayileri ve servis merkezleri, aile restoranları, bankalar ve sigorta şirketleri ile kurumsal ofislerdir.',
      },
    ],
  },
  {
    category: 'Ürünler & Teknik',
    items: [
      {
        q: 'Hangi ürün serimiz bana uygun?',
        a: 'Bu tamamen alanınızın boyutuna ve bütçenize göre değişir:\n• Küçük ve dar alanlar için → Oyun Duvarı (duvara monte, sıfır ayak izi)\n• Köşe boşluklarını değerlendirmek için → Oyun Köşesi (entegre modül)\n• Çok çocuklu, geniş salonlar için → Oyun Masası (360° erişim)\n• Düşük bütçeli giriş için → Dokunmatik Ekran (mevcut mobilyaya entegre)\n\nÜcretsiz keşif ziyareti talep etmenizi öneririz; ekibimiz yerinde değerlendirme yaparak size en uygun seriyi önerir.',
      },
      {
        q: 'Ekranlar hangi içerikleri gösteriyor? Güncelleme yapılabiliyor mu?',
        a: 'Tüm sistemlerimiz eğitici ve eğlendirici Türkçe içeriklerle teslim edilir. İçerikler internet bağlantısı üzerinden uzaktan güncellenebilir. Yıllık içerik güncelleme hizmeti bakım sözleşmesine dahildir. İsteğe bağlı olarak kurumunuza özel içerik ve marka materyalleri de eklenebilir.',
      },
      {
        q: 'Ekranlar hijyenik mi? Hastane ortamına uygun mu?',
        a: 'Evet. Oyun Duvarı serimiz IP54 sertifikasına sahiptir; nem ve toza karşı korumalıdır. Tüm dokunmatik yüzeyler hastane sınıfı dezenfektanlarla silinebilir. Antimikrobiyal yüzey kaplama seçeneği de mevcuttur.',
      },
      {
        q: 'Kurulum ne kadar sürer? Yapısal tadilat gerekiyor mu?',
        a: 'Oyun Köşesi modülü için hiç kurulum gerekmez; elektrik bağlantısıyla hemen çalışır. Oyun Duvarı kurulumu ortalama yarım–1 iş günü sürer. Dokunmatik Ekran, VESA uyumlu standart braketlerle 4–6 saatte devreye alınır. Oyun Masası kurulumu yaklaşık 1 iş günüdür. Tüm işlemler kurulum ekibimiz tarafından gerçekleştirilir.',
      },
    ],
  },
  {
    category: 'Satın Alma & Fiyat',
    items: [
      {
        q: 'Fiyatlar ne kadar? Fiyat listesi paylaşıyor musunuz?',
        a: 'Fiyatlar; seçilen seri, ekran boyutu, adet ve kurulum lokasyonuna göre değişiklik gösterir. Standart bir fiyat listesi yerine, kurumunuzun ihtiyaçlarını değerlendirerek size özel teklif hazırlıyoruz. Teklif almak için iletişim formunu doldurabilir veya bizi arayabilirsiniz.',
      },
      {
        q: 'Kiralama seçeneği var mı?',
        a: 'Evet. Satın alma yanı sıra aylık sabit ücretli kiralama modelimiz de mevcuttur. Bu model özellikle bütçe planlaması yapmak isteyen kurumlar için uygundur. Kiralama paketine kurulum, bakım ve içerik güncellemesi dahildir.',
      },
      {
        q: 'Garanti ve bakım koşulları nelerdir?',
        a: 'Tüm ürünlerimiz 5 yıl donanım garantisiyle teslim edilir. Yıllık önleyici bakım hizmeti standart pakete dahildir. Arıza durumunda önce uzaktan destek sağlanır; çözülemeyen durumlarda yerinde teknik servis 48 saat içinde devreye girer.',
      },
      {
        q: 'Vergi faturası ve e-fatura düzenleniyor mu?',
        a: 'Evet. Şirketimiz Türkiye\'de tüm yasal gerekliliklere uygun olarak faaliyet göstermektedir. KDV dahil e-fatura veya e-arşiv fatura düzenlenmektedir.',
      },
    ],
  },
  {
    category: 'KVKK & Güvenlik',
    items: [
      {
        q: 'Sistemler çocuklardan veri topluyor mu?',
        a: 'Hayır. Hiçbir sistemimiz çocuklardan kişisel veri toplamaz. Ekranlar internete bağlı olup yalnızca içerik güncellemesi ve sistem sağlığı izleme amacıyla kullanılır. KVKK kapsamında veri sorumluluğu politikamız kamuoyuyla paylaşılmaktadır.',
      },
      {
        q: 'Sistemler kurumsal ağa bağlanıyor mu?',
        a: 'Sistemlerimiz tercihen kendi ayrı Wi-Fi ağı veya Ethernet bağlantısı üzerinden çalışır. Kurumsal ağa bağlanmaları zorunlu değildir; bu sayede BT güvenlik politikalarınızı etkilemez.',
      },
    ],
  },
];

// Tek soru-cevap satırı
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left
                   hover:text-blue-600 transition-colors duration-150 group"
        aria-expanded={open}
      >
        <span className="text-[15px] font-semibold text-gray-800 group-hover:text-blue-600
                         leading-snug">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300
                      ${open ? 'rotate-180 text-blue-500' : ''}`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out
                    ${open ? 'max-h-[500px] opacity-100 pb-5' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-[14px] text-gray-500 leading-relaxed whitespace-pre-line">
          {a}
        </p>
      </div>
    </div>
  );
};

const FaqPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="bg-white border-b border-gray-100 pt-28 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm text-gray-400
                       hover:text-gray-700 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Ana Sayfaya Dön
          </button>

          <span className="inline-block text-xs font-bold uppercase tracking-widest
                           text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
            Sık Sorulan Sorular
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
            Aklınızdaki Soruları Yanıtlıyoruz
          </h1>
          <p className="text-gray-500 text-base">
            Burada yanıt bulamazsanız, ekibimiz size yardımcı olmaktan memnuniyet duyar.
          </p>
        </div>
      </div>

      {/* ── İçerik ── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        {FAQS.map((section) => (
          <div key={section.category} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Kategori başlığı */}
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/60">
              <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600">
                {section.category}
              </h2>
            </div>
            {/* Sorular */}
            <div className="px-6">
              {section.items.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}

        {/* Alt CTA */}
        <div className="bg-gray-900 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-2">
            Hâlâ sorunuz mu var?
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Uzman ekibimiz hafta içi 09:00–18:00 arasında hizmetinizdedir.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+902120000000"
              className="inline-flex items-center justify-center gap-2 px-6 py-3
                         bg-blue-600 hover:bg-blue-700 text-white font-semibold
                         text-sm rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4" />
              +90 (212) 000 00 00
            </a>
            <a
              href="mailto:info@orgacontrol.com.tr"
              className="inline-flex items-center justify-center gap-2 px-6 py-3
                         bg-white/10 hover:bg-white/15 text-white font-semibold
                         text-sm rounded-xl border border-white/10 transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@orgacontrol.com.tr
            </a>
          </div>
        </div>
      </div>

    </div>
  );
};

export default FaqPage;
