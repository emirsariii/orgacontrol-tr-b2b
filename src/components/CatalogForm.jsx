import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// ---------------------------------------------------------------------------
// Sabitler
// ---------------------------------------------------------------------------
const COZUM_SECENEKLERI = [
  { value: '', label: 'İlgilendiğim çözümü seçiniz...' },
  { value: 'hastaneler', label: 'Hastaneler & Klinikler' },
  { value: 'avm-perakende', label: 'AVM / Perakende Mağazaları' },
  { value: 'restoranlar', label: 'Restoranlar & Kafeler' },
  { value: 'otomotiv', label: 'Otomotiv & Araç Bayileri' },
];

// ---------------------------------------------------------------------------
// Validasyon
// ---------------------------------------------------------------------------
const validate = (f) => {
  const e = {};
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!f.firmaAdi.trim())
    e.firmaAdi = 'Firma Adı zorunlu bir alandır.';

  if (!f.adSoyad.trim())
    e.adSoyad = 'Ad Soyad zorunlu bir alandır.';
  else if (f.adSoyad.trim().split(' ').filter(Boolean).length < 2)
    e.adSoyad = 'Lütfen ad ve soyadınızı eksiksiz giriniz.';

  if (!f.email.trim())
    e.email = 'E-posta adresi zorunlu bir alandır.';
  else if (!emailRx.test(f.email))
    e.email = 'Lütfen geçerli bir e-posta adresi giriniz.';

  if (f.postaKodu && !/^\d{5}$/.test(f.postaKodu.trim()))
    e.postaKodu = 'Posta kodu 5 haneli olmalıdır.';

  if (!f.kvkk)
    e.kvkk = 'Formu göndermek için KVKK Aydınlatma Metnini onaylamanız zorunludur.';

  return e;
};

// ---------------------------------------------------------------------------
// UTF-8 güvenli konsol çıktısı
// ---------------------------------------------------------------------------
const logPayload = (data) => {
  console.group('%c📦 Katalog & Fiyat Listesi Talebi', 'color:#1d4ed8;font-weight:700;font-size:13px');
  console.log(JSON.stringify(data, null, 2));
  console.groupEnd();
};

// ---------------------------------------------------------------------------
// Küçük bileşenler
// ---------------------------------------------------------------------------
const ErrorMsg = ({ msg }) =>
  msg ? (
    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 font-medium">
      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {msg}
    </p>
  ) : null;

const Label = ({ htmlFor, children, required }) => (
  <label htmlFor={htmlFor} className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">
    {children}
    {required && <span className="text-red-500 ml-0.5">*</span>}
  </label>
);

// ---------------------------------------------------------------------------
// Ana Bileşen
// ---------------------------------------------------------------------------
const CatalogForm = () => {
  const [fields, setFields] = useState({
    firmaAdi: '',
    adSoyad: '',
    email: '',
    adres: '',
    postaKodu: '',
    sehir: '',
    cozum: '',
    kvkk: false,
  });

  const [errors, setErrors]   = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error
  const [submitError, setSubmitError] = useState('');

  // ── handlers ──────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    const next = { ...fields, [name]: val };
    setFields(next);
    if (touched[name]) {
      const errs = validate(next);
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(fields);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(fields).map((k) => [k, true]));
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('loading');
    setSubmitError('');

    if (!isSupabaseConfigured) {
      setSubmitError('Veritabanı bağlantısı yapılandırılmamış.');
      setStatus('error');
      return;
    }

    const { error } = await supabase.from('catalog_requests').insert({
      name:    fields.adSoyad.trim(),
      email:   fields.email.trim(),
      company: fields.firmaAdi.trim(),
      sector:  fields.cozum || null,
      note:    [fields.adres, fields.postaKodu, fields.sehir].filter(Boolean).join(', ') || null,
    });

    if (error) {
      console.error('Supabase hatası:', error);
      setSubmitError(`Gönderim hatası: ${error.message}`);
      setStatus('error');
    } else {
      setStatus('success');
    }
  };

  const handleReset = () => {
    setFields({ firmaAdi: '', adSoyad: '', email: '', adres: '', postaKodu: '', sehir: '', cozum: '', kvkk: false });
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  // ── input sınıf yardımcısı ─────────────────────────────────────────────
  const inputCls = (name) =>
    [
      'w-full bg-white border-b-2 px-0 py-2.5 text-sm text-gray-800 placeholder-gray-300',
      'outline-none transition-colors duration-200',
      errors[name] && touched[name]
        ? 'border-red-400 focus:border-red-500'
        : 'border-gray-200 focus:border-blue-600',
    ].join(' ');

  // ── Başarı ekranı ──────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <section id="catalog" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-md mx-auto text-center py-16">
            {/* Animasyonlu onay ikonu */}
            <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Talebiniz Alındı</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              Katalog ve fiyat listemiz en kısa sürede kurumsal e-posta adresinize
              dijital bağlantı olarak iletilecektir.
            </p>
            <button
              onClick={handleReset}
              className="text-sm text-blue-600 font-semibold hover:underline underline-offset-4 transition"
            >
              ← Yeni Talep Oluştur
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ── Ana form ───────────────────────────────────────────────────────────
  return (
    <section id="catalog" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* ── İki sütunlu kart ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-100 rounded-2xl overflow-hidden shadow-lg">

          {/* ── Sol: Bilgi Paneli ── */}
          <div className="bg-gray-900 text-white p-10 lg:p-14 flex flex-col justify-between">
            <div>
              {/* Başlık */}
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-400 uppercase mb-4">
                B2B Talep Formu
              </p>
              <h2 className="text-3xl font-bold leading-snug mb-6">
                Katalog &amp;<br />Fiyat Listesi
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed mb-10">
                Kurumunuza özel dijital katalog ve güncel fiyat listemizi anında
                e-posta adresinize gönderelim.
              </p>

              {/* Özellik listesi */}
              <ul className="space-y-4">
                {[
                  { icon: '📋', text: 'Tüm ürün modellerimiz ve teknik özellikler' },
                  { icon: '💰', text: 'Güncel B2B net fiyat listesi' },
                  { icon: '🎨', text: 'Özelleştirme ve renk seçenekleri' },
                  { icon: '🔧', text: 'Kurulum ve servis detayları' },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm text-gray-300">
                    <span className="mt-0.5 text-base leading-none flex-shrink-0">{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alt bilgi */}
            <div className="mt-12 pt-8 border-t border-gray-700">
              <p className="text-xs text-gray-500">
                Yalnızca kurumsal müşterilere hizmet verilmektedir.
                <br />
                Bireysel satış yapılmamaktadır.
              </p>
            </div>
          </div>

          {/* ── Sağ: Form ── */}
          <div className="bg-white p-10 lg:p-14">
            <p className="text-xs text-gray-400 mb-8">
              <span className="text-red-500">*</span> ile işaretli alanlar zorunludur.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-7">

              {/* Firma Adı */}
              <div>
                <Label htmlFor="firmaAdi" required>Firma Adı</Label>
                <input
                  id="firmaAdi" name="firmaAdi" type="text"
                  value={fields.firmaAdi} onChange={handleChange} onBlur={handleBlur}
                  placeholder="Şirket / Kurum adınız"
                  className={inputCls('firmaAdi')}
                  autoComplete="organization"
                />
                <ErrorMsg msg={errors.firmaAdi && touched.firmaAdi ? errors.firmaAdi : ''} />
              </div>

              {/* Ad Soyad */}
              <div>
                <Label htmlFor="adSoyad" required>Ad Soyad</Label>
                <input
                  id="adSoyad" name="adSoyad" type="text"
                  value={fields.adSoyad} onChange={handleChange} onBlur={handleBlur}
                  placeholder="Adınız ve soyadınız"
                  className={inputCls('adSoyad')}
                  autoComplete="name"
                />
                <ErrorMsg msg={errors.adSoyad && touched.adSoyad ? errors.adSoyad : ''} />
              </div>

              {/* E-posta */}
              <div>
                <Label htmlFor="email" required>E-posta Adresi</Label>
                <input
                  id="email" name="email" type="email"
                  value={fields.email} onChange={handleChange} onBlur={handleBlur}
                  placeholder="ornek@firma.com.tr"
                  className={inputCls('email')}
                  autoComplete="email"
                />
                <ErrorMsg msg={errors.email && touched.email ? errors.email : ''} />
              </div>

              {/* Adres */}
              <div>
                <Label htmlFor="adres">Adres</Label>
                <input
                  id="adres" name="adres" type="text"
                  value={fields.adres} onChange={handleChange} onBlur={handleBlur}
                  placeholder="Sokak / Cadde / Bina No"
                  className={inputCls('adres')}
                  autoComplete="street-address"
                />
              </div>

              {/* Posta Kodu + Şehir — yan yana */}
              <div className="grid grid-cols-5 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="postaKodu">Posta Kodu</Label>
                  <input
                    id="postaKodu" name="postaKodu" type="text"
                    value={fields.postaKodu} onChange={handleChange} onBlur={handleBlur}
                    placeholder="34000"
                    maxLength={5}
                    className={inputCls('postaKodu')}
                    autoComplete="postal-code"
                    inputMode="numeric"
                  />
                  <ErrorMsg msg={errors.postaKodu && touched.postaKodu ? errors.postaKodu : ''} />
                </div>
                <div className="col-span-3">
                  <Label htmlFor="sehir">Şehir</Label>
                  <input
                    id="sehir" name="sehir" type="text"
                    value={fields.sehir} onChange={handleChange} onBlur={handleBlur}
                    placeholder="İstanbul"
                    className={inputCls('sehir')}
                    autoComplete="address-level2"
                  />
                </div>
              </div>

              {/* Çözüm seçimi */}
              <div>
                <Label htmlFor="cozum">İlgilendiğim Çözüm</Label>
                <div className="relative">
                  <select
                    id="cozum" name="cozum"
                    value={fields.cozum} onChange={handleChange} onBlur={handleBlur}
                    className={[
                      inputCls('cozum'),
                      'appearance-none pr-8 cursor-pointer',
                      fields.cozum === '' ? 'text-gray-300' : 'text-gray-800',
                    ].join(' ')}
                  >
                    {COZUM_SECENEKLERI.map((opt) => (
                      <option key={opt.value} value={opt.value} disabled={opt.value === ''}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {/* Özel ok ikonu */}
                  <svg
                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* KVKK Onay */}
              <div className={`pt-2 ${errors.kvkk && touched.kvkk ? 'text-red-600' : 'text-gray-500'}`}>
                <label htmlFor="kvkk" className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox" name="kvkk" id="kvkk"
                    checked={fields.kvkk} onChange={handleChange} onBlur={handleBlur}
                    className="w-4 h-4 mt-0.5 flex-shrink-0 accent-blue-600 cursor-pointer"
                  />
                  <span className="text-xs leading-relaxed">
                    <a
                      href="/kvkk"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`font-semibold underline underline-offset-2 ${
                        errors.kvkk && touched.kvkk ? 'text-red-600' : 'text-blue-600'
                      }`}
                    >
                      KVKK Aydınlatma Metnini
                    </a>{' '}
                    okudum ve kişisel verilerimin belirtilen amaçlarla işlenmesini
                    onay lıyorum.{' '}
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <ErrorMsg msg={errors.kvkk && touched.kvkk ? errors.kvkk : ''} />
              </div>

              {/* Hata mesajı */}
              {status === 'error' && submitError && (
                <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  {submitError}
                </div>
              )}

              {/* Gönder */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6
                    bg-blue-600 hover:bg-blue-700 active:bg-blue-800
                    text-white text-sm font-semibold tracking-wide
                    rounded-lg transition-colors duration-200
                    disabled:opacity-60 disabled:cursor-not-allowed
                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Gönderiliyor…
                    </>
                  ) : (
                    <>
                      Katalog &amp; Fiyat Listesini Talep Et
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-xs text-gray-400 leading-relaxed">
                  Katalog ve fiyat listesi dijital olarak bağlantı şeklinde iletilecektir.
                  <br />
                  Verileriniz üçüncü taraflarla paylaşılmaz.
                </p>
              </div>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CatalogForm;
