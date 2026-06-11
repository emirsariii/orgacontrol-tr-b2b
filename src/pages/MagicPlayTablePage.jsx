import React from 'react';
import ProductPage from '../components/ProductPage';
import magicPlayTableImg from '../assets/products/magic-playtable.png';

const data = {
  name: 'Oyun Masası',
  tagline: 'Birden fazla çocuk, tek interaktif deneyim.',
  badge: 'Grup Deneyimi',
  badgeBg: 'bg-violet-100',
  badgeText: 'text-violet-700',
  accentFrom: '#7c3aed',
  accentTo: '#6d28d9',
  image: magicPlayTableImg,
  alt: 'Oyun Masası — çok dokunuşlu dijital oyun masası, AVM ve hastane için',
  description:
    'Oyun Masası, masasının her tarafından eş zamanlı olarak oynanabilen interaktif dijital oyun masalarıdır. Hem çocuklar hem de ebeveynler birlikte oynayabilir.',
  longDesc: `Oyun Masası, bekleme salonlarına sosyal ve etkıleşimli bir boyut kazandırır. Geleneksel masaların aksine, dijital yüzey hem eğitici hem eğlendirici içeriklerle donatılmıştır.

10 nokta çoklu dokunuş teknolojisi sayesinde aynı anda birden fazla çocuk farklı köşelerden oyun oynayabilir. 360° erişim tasarımı, masasının her yönünden bağımsız oyun deneyimi sunar.

Temperli cam yüzey hem darbe dayanıklıdır hem de kolaylıkla silinip dezenfekte edilebilir. Masa yüksekliği çocukların boylarına uygun olarak tasarlanmıştır.

AVM'ler, büyük hastane bekleme salonları, restoranlar ve aile eğlence merkezleri için özellikle uygundur.`,
  features: [
    { icon: '👆', title: '10 Nokta Çoklu Dokunuş', desc: 'Aynı anda birden fazla çocuk oynayabilir.' },
    { icon: '🔄', title: '360° Erişim', desc: 'Masanın her yönünden bağımsız oyun deneyimi.' },
    { icon: '🛡️', title: 'Temperli Cam Yüzey', desc: 'Darbe dayanıklı, kolay temizlenebilir.' },
    { icon: '👨‍👩‍👧', title: 'Aile Deneyimi', desc: 'Ebeveynler de çocuklarla birlikte oynayabilir.' },
    { icon: '🎓', title: 'Eğitici İçerik', desc: 'Yaş grubuna göre filtrelenmiş eğitici oyunlar.' },
    { icon: '📊', title: 'Kullanım Analizi', desc: 'Yönetim panelinden kullanım istatistikleri görüntülenir.' },
  ],
  specs: [
    { label: 'Masa Boyutu',          value: '140 × 80 cm (standart)' },
    { label: 'Ekran Boyutu',         value: '55″ (gömülü, temperli cam)' },
    { label: 'Dokunmatik Teknoloji', value: 'PCAP — 10 nokta çoklu dokunuş' },
    { label: 'Yüzey Malzemesi',      value: '8 mm temperli güvenlik camı' },
    { label: 'İşletim Sistemi',      value: 'Android 11 (ticari)' },
    { label: 'Garanti',              value: '5 yıl donanım garantisi' },
    { label: 'Maksimum Kullanıcı',   value: '6 çocuk eş zamanlı' },
    { label: 'İçerik Güncelleme',    value: 'Uzaktan — internet bağlantısı ile' },
  ],
  useCases: [
    { icon: '🛍️', label: 'AVM & Perakende' },
    { icon: '🏥', label: 'Büyük Hastaneler' },
    { icon: '🍕', label: 'Aile Restoranları' },
    { icon: '🎡', label: 'Eğlence Merkezleri' },
  ],
};

const MagicPlayTablePage = () => <ProductPage product={data} />;
export default MagicPlayTablePage;
