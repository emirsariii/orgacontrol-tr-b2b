import React from 'react';
import ProductPage from '../components/ProductPage';
import myKidsCornerImg from '../assets/products/mykidscorner.png';

const data = {
  name: 'Oyun Köşesi',
  tagline: 'Anahtar teslim oyun köşesi — sıfır montaj stresi.',
  badge: 'Köşe Çözümü',
  badgeBg: 'bg-orange-100',
  badgeText: 'text-orange-700',
  accentFrom: '#f97316',
  accentTo: '#ea580c',
  image: myKidsCornerImg,
  alt: 'Oyun Köşesi — entegre oturma birimli oyun köşesi, AVM ve hastane için',
  description:
    'Oyun Köşesi, oturma birimi ve interaktif ekranı tek bir modülünde birleştirir. Ek mobilya veya kurulum gerektirmez; doğrudan istediğiniz köşeye yerleştirilir ve hemen çalışmaya başlar.',
  longDesc: `Oyun Köşesi, bekleme alanlarının köşelerini çocuklar için cazip, güvenli ve hijyenik bir oyun bölgesine dönüştürür.

Her modül kendi içinde bütündür: Oturma bölümü, ekran, içerik sistemi ve kablo yönetimi tek bir kabinenin içindedir. Elektrik bağlantısı yapıldıktan sonra herhangi bir ek kurulum gerekmez.

Modüler yapısı sayesinde birden fazla Oyun Köşesi birbirine eklenerek daha büyük oyun alanları oluşturulabilir. AVM'ler, büyük hastane bekleme salonları ve havalimanları için bu özellik büyük avantaj sağlar.

Yüzeyler hastane sınıfı temizlik ürünleriyle temizlenebilir; köşeler ve kenarlar yumuşatılmıştır. Çocukların yaralanmasını önlemek için tüm köşe ve kenarlar yuvarlaktır.`,
  features: [
    { icon: '🪑', title: 'Entegre Oturma', desc: 'Ayrıca koltuk veya sehpa almanıza gerek yoktur.' },
    { icon: '📦', title: 'Takıp Çalıştır', desc: 'Elektrik bağlantısıyla hemen aktif olur.' },
    { icon: '🧩', title: 'Modüler Genişleme', desc: 'Birden fazla modül yan yana eklenebilir.' },
    { icon: '🧼', title: 'Kolay Temizlik', desc: 'Hastane sınıfı dezenfektan ile silinebilir yüzey.' },
    { icon: '🔒', title: 'Çocuk Güvenliği', desc: 'Tüm köşeler yumuşatılmış; keskin kenar yoktur.' },
    { icon: '🎨', title: 'Renk Seçeneği', desc: 'Kurumunuzun renk paletine göre özelleştirilebilir.' },
  ],
  specs: [
    { label: 'Modül Boyutu',         value: '120 × 80 × 120 cm (G × D × Y)' },
    { label: 'Ekran Boyutu',         value: '32″ veya 43″' },
    { label: 'Oturma Kapasitesi',    value: '2–4 çocuk (yaş 2–12)' },
    { label: 'Montaj',               value: 'Montaj gerektirmez — tak çalıştır' },
    { label: 'İşletim Sistemi',      value: 'Android 11 (ticari)' },
    { label: 'Garanti',              value: '5 yıl donanım garantisi' },
    { label: 'Yüzey Malzemesi',      value: 'Antimikrobiyal plastik + kumaş bölge' },
    { label: 'İçerik Güncelleme',    value: 'Uzaktan — internet bağlantısı ile' },
  ],
  useCases: [
    { icon: '🏥', label: 'Hastane Bekleme' },
    { icon: '🛍️', label: 'AVM & Mağaza' },
    { icon: '🍕', label: 'Restoranlar' },
    { icon: '✈️', label: 'Havalimanı' },
  ],
};

const MyKidsCornerPage = () => <ProductPage product={data} />;
export default MyKidsCornerPage;
