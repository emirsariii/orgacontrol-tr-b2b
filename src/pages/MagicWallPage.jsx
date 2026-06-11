import React from 'react';
import ProductPage from '../components/ProductPage';
import magicWallImg from '../assets/products/magic-wall.png';

const data = {
  name: 'Oyun Duvarı',
  tagline: 'Duvara monte, sıfır ayak izi — maksimum etki.',
  badge: 'Duvar Çözümü',
  badgeBg: 'bg-blue-100',
  badgeText: 'text-blue-700',
  accentFrom: '#2563EB',
  accentTo: '#1d4ed8',
  image: magicWallImg,
  alt: 'Oyun Duvarı — duvara monte interaktif oyun paneli, hastane bekleme alanı',
  description:
    'Oyun Duvarı, bekleme salonlarının boş duvarlarını interaktif bir oyun alanına dönüştürür. Flush montaj sayesinde duvardan hiç çıkıntı yapmaz; hasta ve ziyaretçilerin geçişini engellemez.',
  longDesc: `Oyun Duvarı, hastaneler, klinikler, sigorta şirketleri ve otomotiv bayileri gibi kurumların bekleme salonlarında boş duvarlara monte edilen interaktif dijital oyun panellerinden oluşur.

Çocuklar panelin dokunmatik yüzeyi ile eğitici oyunlar oynayabilir; ebeveynler ise masalarında veya bekleme koltukları üzerinde huzurla zamanlarını geçirebilir.

IP54 sertifikasıyla nem ve toz geçirmez yapısı, hastane ortamlarında kullanım için uygundur. İnce profil tasarımı odanın görsel bütünlüğünü korurken modern bir atmosfer sunar.

İçerikler Türkçe olarak önceden yüklüdür ve yıllık içerik güncellemesi hizmetimiz kapsamında uzaktan güncellenebilir.`,
  features: [
    { icon: '📐', title: 'Flush Montaj', desc: 'Duvardan hiç çıkıntı yapmaz; geçiş güvenliğini korur.' },
    { icon: '🧼', title: 'IP54 Hijyen', desc: 'Hastane standartlarında nem ve toz geçirmezlik sertifikası.' },
    { icon: '📺', title: 'Geniş Ekran Seçeneği', desc: '32″, 43″, 55″ ve 65″ ekran boyutları mevcuttur.' },
    { icon: '🔌', title: 'Gizli Kablo', desc: 'Tüm kablolar duvar içinde gizlenir; temiz görünüm sağlar.' },
    { icon: '🎮', title: 'Türkçe İçerik', desc: 'Eğitici ve eğlendirici içerikler Türkçe olarak yüklüdür.' },
    { icon: '🔧', title: 'Uzaktan Güncelleme', desc: 'İçerikler internet üzerinden uzaktan güncellenebilir.' },
  ],
  specs: [
    { label: 'Ekran Boyutu',         value: '32″ / 43″ / 55″ / 65″' },
    { label: 'Dokunmatik Teknoloji', value: 'PCAP — 10 nokta çoklu dokunuş' },
    { label: 'Koruma Sınıfı',        value: 'IP54' },
    { label: 'Montaj Tipi',          value: 'Duvara flush montaj (VESA uyumlu)' },
    { label: 'İşletim Sistemi',      value: 'Android 11 (ticari)' },
    { label: 'Garanti',              value: '5 yıl donanım garantisi' },
    { label: 'Bakım',                value: 'Yıllık önleyici bakım dahil' },
    { label: 'İçerik Güncelleme',    value: 'Uzaktan — internet bağlantısı ile' },
  ],
  useCases: [
    { icon: '🏥', label: 'Hastaneler & Klinikler' },
    { icon: '🏢', label: 'Sigorta Şirketleri' },
    { icon: '🚗', label: 'Otomotiv Bayileri' },
    { icon: '💼', label: 'Kurumsal Ofisler' },
  ],
};

const MagicWallPage = () => <ProductPage product={data} />;
export default MagicWallPage;
