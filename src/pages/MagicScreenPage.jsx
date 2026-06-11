import React from 'react';
import ProductPage from '../components/ProductPage';
import magicScreenImg from '../assets/products/magic-screen.png';

const data = {
  name: 'Dokunmatik Ekran',
  tagline: 'Mevcut mobilyanıza dijital güç katın — minimum tadilat.',
  badge: 'Entegrasyon',
  badgeBg: 'bg-teal-100',
  badgeText: 'text-teal-700',
  accentFrom: '#0d9488',
  accentTo: '#0f766e',
  image: magicScreenImg,
  alt: 'Dokunmatik Ekran — mobilyaya entegre dokunmatik ekran sistemi',
  description:
    'Dokunmatik Ekran, mevcut mobilyalarınıza veya duvarlarınıza entegre edilebilen dokunmatik ekran sistemleridir. En ekonomik giriş çözümü olarak kurumunuzun mevcut iç tasarımını bozmadan dijital dönüşüm sağlar.',
  longDesc: `Dokunmatik Ekran, interaktif çocuk sistemlerine en düşük bütçeyle geçmek isteyen kurumlar için ideal çözümdür.

Standart VESA montaj sistemi sayesinde mevcut mobilyalarınıza, raflarınıza veya duvarlarınızdaki mevcut TV braketlerine kolaylıkla monte edilebilir. Yapısal tadilat gerektirmez.

Kablo yönetimi aksesuarları kurulum sırasında ürünle birlikte teslim edilir. Profesyonel kurulum ekibimiz tüm entegrasyon sürecini yönetir.

İçerik sistemi diğer serilerle aynıdır; Türkçe eğitici oyunlar, internet üzerinden uzaktan güncellenebilir içerik yönetim sistemi ve yıllık teknik servis bu pakete dahildir.`,
  features: [
    { icon: '🪛', title: 'VESA Uyumlu Montaj', desc: 'Her standart mobilya ve brakete uyar.' },
    { icon: '🔌', title: 'Gizli Kablo', desc: 'Kablo yönetim aksesuarları dahildir.' },
    { icon: '💰', title: 'En Ekonomik Seçenek', desc: 'Minimum yatırımla dijital dönüşüm.' },
    { icon: '🎨', title: 'Mevcut Dekorasyon', desc: 'Kurumunuzun estetik bütünlüğünü korur.' },
    { icon: '⚡', title: 'Hızlı Kurulum', desc: 'Ortalama yarım günde teslim ve devreye alma.' },
    { icon: '🔧', title: 'Esnek Entegrasyon', desc: 'Duvar, mobilya veya stand seçeneğiyle gelir.' },
  ],
  specs: [
    { label: 'Ekran Boyutu',         value: '22″ / 27″ / 32″' },
    { label: 'Dokunmatik Teknoloji', value: 'PCAP — 10 nokta çoklu dokunuş' },
    { label: 'Montaj Uyumu',         value: 'VESA 75 / 100 / 200 standart' },
    { label: 'İşletim Sistemi',      value: 'Android 11 (ticari)' },
    { label: 'Bağlantı',             value: 'Wi-Fi + Ethernet' },
    { label: 'Garanti',              value: '5 yıl donanım garantisi' },
    { label: 'Kurulum Süresi',       value: 'Yaklaşık 4–6 saat' },
    { label: 'İçerik Güncelleme',    value: 'Uzaktan — internet bağlantısı ile' },
  ],
  useCases: [
    { icon: '🚗', label: 'Otomotiv Bayileri' },
    { icon: '🏦', label: 'Bankalar & Finans' },
    { icon: '💊', label: 'Eczane & Klinik' },
    { icon: '🏢', label: 'Kurumsal Ofisler' },
  ],
};

const MagicScreenPage = () => <ProductPage product={data} />;
export default MagicScreenPage;
