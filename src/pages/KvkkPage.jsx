import React, { useState } from 'react';
import { Shield, ChevronDown, ChevronUp } from 'lucide-react';

const SECTIONS = [
  {
    title: '1. Veri Sorumlusu',
    content: `Bu Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında OrgaControl Türkiye ("Şirket") tarafından hazırlanmıştır.

Veri Sorumlusu: OrgaControl Türkiye
Adres: Örnek Mah. Demo Cad. No:1, İstanbul, Türkiye
E-posta: kvkk@orgacontrol.com.tr
Telefon: +90 212 000 00 00`,
  },
  {
    title: '2. İşlenen Kişisel Veriler',
    content: `Şirketimiz tarafından işlenen kişisel veriler şunlardır:

• Kimlik Bilgileri: Ad, soyad
• İletişim Bilgileri: E-posta adresi, telefon numarası
• Kurumsal Bilgiler: Firma adı, unvan, sektör
• İşlem Bilgileri: Talep ve şikayet bilgileri
• Pazarlama Bilgileri: Ürün ve hizmet tercihleri
• Teknik Veriler: IP adresi, çerez bilgileri, tarayıcı türü`,
  },
  {
    title: '3. Kişisel Verilerin İşlenme Amaçları',
    content: `Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:

• Ürün ve hizmet teklifleri sunmak
• Müşteri ilişkileri yönetimi ve destek hizmetleri sağlamak
• Sözleşme süreçlerini yürütmek
• Yasal yükümlülükleri yerine getirmek
• Pazarlama ve tanıtım faaliyetleri yürütmek (açık rızanız dahilinde)
• Web sitesi güvenliğini ve işlevselliğini sağlamak
• İstatistiksel analizler ve raporlama yapmak`,
  },
  {
    title: '4. Kişisel Verilerin Aktarılması',
    content: `Kişisel verileriniz; yasal zorunluluklar çerçevesinde yetkili kamu kurum ve kuruluşlarına, hizmet aldığımız iş ortaklarına ve teknoloji hizmet sağlayıcılarına aktarılabilir. Yurt dışı aktarım söz konusu olduğunda KVKK'nın 9. maddesi kapsamında gerekli güvenceler sağlanır.`,
  },
  {
    title: '5. Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi',
    content: `Kişisel verileriniz; web sitemiz üzerinden doldurulan formlar, e-posta ve telefon görüşmeleri, iş toplantıları ve çeşitli dijital kanallar aracılığıyla toplanmaktadır.

Hukuki sebepler:
• Sözleşmenin kurulması veya ifası için zorunlu olması
• Hukuki yükümlülüğün yerine getirilmesi
• Meşru menfaatlerimizin korunması
• Açık rızanızın alınması`,
  },
  {
    title: '6. Kişisel Verilerin Saklanma Süresi',
    content: `Kişisel verileriniz, işlenme amacının gerektirdiği süre boyunca saklanır. Yasal yükümlülükler kapsamında belirlenen saklama süreleri esas alınır. Amacın sona ermesi veya yasal sürenin dolması halinde veriler silinir, yok edilir veya anonim hale getirilir.`,
  },
  {
    title: '7. İlgili Kişinin Hakları (KVKK Madde 11)',
    content: `KVKK kapsamında aşağıdaki haklara sahipsiniz:

• Kişisel verilerinizin işlenip işlenmediğini öğrenme
• İşlenmişse buna ilişkin bilgi talep etme
• İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme
• Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme
• Eksik veya yanlış işlenmişse düzeltilmesini isteme
• KVKK'nın 7. maddesinde öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme
• İşlemenin otomatik sistemler vasıtasıyla gerçekleştirilmesi durumunda aleyhte sonuç doğurmasına itiraz etme
• Kanuna aykırı işlenmesi sebebiyle zarara uğranılması halinde tazminat talep etme`,
  },
  {
    title: '8. Başvuru Yöntemi',
    content: `Haklarınızı kullanmak için kvkk@orgacontrol.com.tr adresine e-posta gönderebilir veya iadeli taahhütlü posta ile yazılı başvuruda bulunabilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz olarak sonuçlandırılacaktır.`,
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
        ? <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
        : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
    </button>
    {isOpen && (
      <div className="px-6 pb-6 pt-2 bg-white border-t border-gray-50">
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{content}</p>
      </div>
    )}
  </div>
);

const KvkkPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      {/* Hero */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-blue-700 to-blue-600 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <span className="inline-block px-4 py-1.5 bg-white/20 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-4">
            Yasal Bilgilendirme
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            KVKK Aydınlatma Metni
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinizin işlenmesine ilişkin bilgilendirme.
          </p>
          <p className="text-white/60 text-sm mt-4">Son güncelleme: Ocak 2025</p>
        </div>
      </section>

      {/* İçerik */}
      <section className="max-w-4xl mx-auto px-4 py-16">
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

        {/* İletişim Kutusu */}
        <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-6">
          <p className="text-sm font-semibold text-blue-800 mb-2">📬 KVKK Başvuru İletişim</p>
          <p className="text-sm text-blue-700">
            Kişisel verilerinizle ilgili her türlü başvuru ve talepleriniz için:{' '}
            <a href="mailto:kvkk@orgacontrol.com.tr" className="font-bold underline">
              kvkk@orgacontrol.com.tr
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default KvkkPage;
