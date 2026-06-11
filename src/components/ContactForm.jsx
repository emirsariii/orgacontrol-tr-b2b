import React, { useState } from 'react';
import { Send, User, Mail, Building2, MessageSquare, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// ---------------------------------------------------------------------------
// Yardımcı: Türkçe karakter güvenli JSON çıktısı (UTF-8 bozulmalarını önler)
// ---------------------------------------------------------------------------
const logFormDataSafely = (data) => {
  // JSON.stringify zaten UTF-8 karakterleri olduğu gibi korur;
  // ensure=ascii=false eşdeğeri: tüm Türkçe karakterler escape edilmez.
  const json = JSON.stringify(data, null, 2);
  console.log('%c📋 Form Verisi (UTF-8 Güvenli JSON)', 'color: #2563eb; font-weight: bold; font-size: 13px;');
  console.log(json);
};

// ---------------------------------------------------------------------------
// Validasyon kuralları
// ---------------------------------------------------------------------------
const validate = (fields) => {
  const errors = {};

  if (!fields.adSoyad.trim()) {
    errors.adSoyad = 'Ad Soyad alanı boş bırakılamaz.';
  } else if (fields.adSoyad.trim().length < 3) {
    errors.adSoyad = 'Lütfen tam adınızı ve soyadınızı giriniz.';
  }

  // Kurumsal e-posta: gmail, hotmail, yahoo vb. kişisel domainleri reddeder
  const kisiselDomainler = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'yandex.com', 'icloud.com'];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!fields.email.trim()) {
    errors.email = 'Kurumsal e-posta adresi alanı boş bırakılamaz.';
  } else if (!emailRegex.test(fields.email)) {
    errors.email = 'Lütfen geçerli bir kurumsal e-posta adresi giriniz.';
  } else {
    const domain = fields.email.split('@')[1]?.toLowerCase();
    if (kisiselDomainler.includes(domain)) {
      errors.email = 'Lütfen kişisel değil, kurumsal e-posta adresinizi giriniz.';
    }
  }

  if (!fields.firmaAdi.trim()) {
    errors.firmaAdi = 'Firma Adı alanı boş bırakılamaz.';
  } else if (fields.firmaAdi.trim().length < 2) {
    errors.firmaAdi = 'Lütfen geçerli bir firma adı giriniz.';
  }

  if (!fields.mesaj.trim()) {
    errors.mesaj = 'Mesaj alanı boş bırakılamaz.';
  } else if (fields.mesaj.trim().length < 20) {
    errors.mesaj = 'Mesajınız en az 20 karakter içermelidir.';
  }

  if (!fields.kvkk) {
    errors.kvkk = 'Formu göndermek için KVKK Aydınlatma Metnini kabul etmeniz zorunludur.';
  }

  return errors;
};

// ---------------------------------------------------------------------------
// ContactForm Bileşeni
// ---------------------------------------------------------------------------
const ContactForm = () => {
  const [fields, setFields] = useState({
    adSoyad: '',
    email: '',
    firmaAdi: '',
    mesaj: '',
    kvkk: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [submitError, setSubmitError] = useState('');

  // Alan değişikliklerini yönetir
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    const updatedFields = { ...fields, [name]: newValue };
    setFields(updatedFields);

    // Kullanıcı yazmaya başladıktan sonra canlı validasyon
    if (touched[name]) {
      const newErrors = validate(updatedFields);
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  // Alandan çıkıldığında "dokunuldu" olarak işaretler
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(fields);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  // Form gönderimi
  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ adSoyad: true, email: true, firmaAdi: true, mesaj: true, kvkk: true });
    const validationErrors = validate(fields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitState('loading');
    setSubmitError('');

    // Supabase yapılandırılmamışsa uyar
    if (!isSupabaseConfigured) {
      setSubmitError('⚠️ Veritabanı bağlantısı yapılandırılmamış. .env dosyasını kontrol edin.');
      setSubmitState('error');
      return;
    }

    const { error } = await supabase.from('contact_submissions').insert({
      name:    fields.adSoyad.trim(),
      email:   fields.email.trim(),
      company: fields.firmaAdi.trim(),
      message: fields.mesaj.trim(),
    });

    if (error) {
      console.error('Supabase hatası:', error);
      setSubmitError(`Gönderim hatası: ${error.message}`);
      setSubmitState('error');
    } else {
      setSubmitState('success');
    }
  };

  // Formu sıfırla
  const handleReset = () => {
    setFields({ adSoyad: '', email: '', firmaAdi: '', mesaj: '', kvkk: false });
    setErrors({});
    setTouched({});
    setSubmitState('idle');
  };

  // Hata stili yardımcısı
  const inputClass = (fieldName) =>
    `w-full px-4 py-3 rounded-xl border-2 bg-white text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:ring-2 ${
      errors[fieldName] && touched[fieldName]
        ? 'border-red-400 focus:ring-red-200 focus:border-red-500'
        : 'border-gray-200 focus:ring-blue-100 focus:border-blue-500'
    }`;

  // -------------------------------------------------------------------------
  // Başarı Ekranı
  // -------------------------------------------------------------------------
  if (submitState === 'success') {
    return (
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12 flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Mesajınız Alındı!</h2>
            <p className="text-gray-600 leading-relaxed">
              Talebiniz başarıyla iletildi. En kısa sürede kurumsal e-posta adresinize
              dönüş yapılacaktır.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Yeni Mesaj Gönder
            </button>
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------------------
  // Ana Form
  // -------------------------------------------------------------------------
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Başlık */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Bizimle{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              İletişime Geçin
            </span>
          </h2>
          <p className="text-gray-500 text-base">
            Kurumunuza özel teklif almak için formu doldurun, ekibimiz size ulaşsın.
          </p>
        </div>

        {/* Form Kartı */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-gray-100">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">

            {/* Ad Soyad */}
            <div>
              <label htmlFor="adSoyad" className="block text-sm font-semibold text-gray-700 mb-2">
                Ad Soyad <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  id="adSoyad"
                  name="adSoyad"
                  type="text"
                  value={fields.adSoyad}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Örn: Ahmet Yılmaz"
                  className={`${inputClass('adSoyad')} pl-11`}
                  autoComplete="name"
                />
              </div>
              {errors.adSoyad && touched.adSoyad && (
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {errors.adSoyad}
                </p>
              )}
            </div>

            {/* Kurumsal E-posta */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Kurumsal E-posta <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={fields.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Örn: ahmet.yilmaz@firma.com.tr"
                  className={`${inputClass('email')} pl-11`}
                  autoComplete="email"
                />
              </div>
              {errors.email && touched.email && (
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Firma Adı */}
            <div>
              <label htmlFor="firmaAdi" className="block text-sm font-semibold text-gray-700 mb-2">
                Firma Adı <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  id="firmaAdi"
                  name="firmaAdi"
                  type="text"
                  value={fields.firmaAdi}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Örn: Yılmaz Holding A.Ş."
                  className={`${inputClass('firmaAdi')} pl-11`}
                  autoComplete="organization"
                />
              </div>
              {errors.firmaAdi && touched.firmaAdi && (
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {errors.firmaAdi}
                </p>
              )}
            </div>

            {/* Mesajınız */}
            <div>
              <label htmlFor="mesaj" className="block text-sm font-semibold text-gray-700 mb-2">
                Mesajınız <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                <textarea
                  id="mesaj"
                  name="mesaj"
                  rows={5}
                  value={fields.mesaj}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Kurumunuzun ihtiyaçlarını ve beklentilerinizi kısaca açıklayınız..."
                  className={`${inputClass('mesaj')} pl-11 resize-none`}
                />
              </div>
              <div className="flex justify-between items-start mt-1.5">
                {errors.mesaj && touched.mesaj ? (
                  <p className="flex items-center gap-1.5 text-sm text-red-600 font-medium">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {errors.mesaj}
                  </p>
                ) : (
                  <span />
                )}
                <span className={`text-xs ml-auto pl-2 ${fields.mesaj.length < 20 ? 'text-gray-400' : 'text-green-500'}`}>
                  {fields.mesaj.length} / 20 min.
                </span>
              </div>
            </div>

            {/* KVKK Onay Kutusu */}
            <div className={`rounded-xl border-2 p-4 transition-colors duration-200 ${
              errors.kvkk && touched.kvkk
                ? 'border-red-300 bg-red-50'
                : 'border-gray-200 bg-gray-50'
            }`}>
              <label htmlFor="kvkk" className="flex items-start gap-3 cursor-pointer">
                {/* Gerçek checkbox — görünür ve tıklanabilir */}
                <input
                  id="kvkk"
                  name="kvkk"
                  type="checkbox"
                  checked={fields.kvkk}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-5 h-5 mt-0.5 flex-shrink-0 accent-blue-600 cursor-pointer"
                />
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 leading-relaxed">
                    <a
                      href="/kvkk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-semibold hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      KVKK Aydınlatma Metnini
                    </a>{' '}
                    okudum ve kişisel verilerimin işlenmesine onay veriyorum.{' '}
                    <span className="text-red-500 font-semibold">*</span>
                  </span>
                </div>
              </label>

              {errors.kvkk && touched.kvkk && (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-red-600 font-medium pl-8">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {errors.kvkk}
                </p>
              )}
            </div>

            {/* Hata Mesajı */}
            {submitState === 'error' && submitError && (
              <div className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-xl">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700 font-medium">{submitError}</p>
              </div>
            )}

            {/* Gönder Butonu */}
            <button
              type="submit"
              disabled={submitState === 'loading'}
              className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {submitState === 'loading' ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Gönderiliyor...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Talebi Gönder
                </>
              )}
            </button>

            <p className="text-xs text-center text-gray-400">
              <span className="text-red-500">*</span> ile işaretli alanlar zorunludur.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
