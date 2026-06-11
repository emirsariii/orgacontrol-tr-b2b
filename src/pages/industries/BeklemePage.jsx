import React from 'react';
import IndustryPage from '../../components/IndustryPage';

const data = {
  badge: 'Bekleme Alanları',
  badgeColor: 'bg-white/20 text-white',
  heroGradient: 'bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400',
  heroIcon: '⏳',
  title: 'Bekleme Odaları &',
  highlight: 'Lobi Alanları İçin Çözümler',
  description:
    'Her bekleme alanını bir fırsata dönüştürün. Müşterileriniz beklerken eğlenirken siz de marka değerinizi artırın.',
  stats: [
    { value: '%60', label: 'Müşteri Memnuniyeti Artışı' },
    { value: '3x', label: 'Daha Kısa Algılanan Bekleme' },
    { value: '%30', label: 'Şikayet Azalması' },
    { value: '∞', label: 'İçerik Güncelleme İmkânı' },
  ],
  benefits: [
    {
      icon: '⏱️',
      bg: 'bg-orange-50',
      title: 'Zaman Algısını Değiştirin',
      desc: '20 dakikalık bekleme, etkileşimli içerikle 5 dakika gibi hissettirilebilir.',
    },
    {
      icon: '📢',
      bg: 'bg-amber-50',
      title: 'Dijital Reklam Alanı',
      desc: 'Kampanyalarınızı, yeni ürünlerinizi ve duyurularınızı ekranda canlı yayınlayın.',
    },
    {
      icon: '🎮',
      bg: 'bg-yellow-50',
      title: 'Çocuklar İçin Oyun',
      desc: 'Ebeveynler işlemlerini rahatça tamamlarken çocuklar güvenli oyun köşesinde vakit geçirir.',
    },
    {
      icon: '🌐',
      bg: 'bg-teal-50',
      title: 'Çok Dilli Destek',
      desc: 'Türkçe, İngilizce ve diğer dillerde içerik sunarak tüm müşterilerinize hitap edin.',
    },
    {
      icon: '🔋',
      bg: 'bg-green-50',
      title: 'Düşük Enerji Tüketimi',
      desc: 'Enerji tasarruflu LED teknolojisi ile işletme maliyetlerinizi düşürün.',
    },
    {
      icon: '📱',
      bg: 'bg-blue-50',
      title: 'Uzaktan Yönetim',
      desc: 'İçerikleri internet bağlantısı üzerinden istediğiniz yerden güncelleyin.',
    },
  ],
  useCases: [
    { icon: '🏦', title: 'Banka & Finans Şubeleri', desc: 'Müşteri sırası beklerken eğlenceli ve bilgilendirici içerik.' },
    { icon: '🏛️', title: 'Devlet Daireleri', desc: 'Vatandaş memnuniyetini artıran modern bekleme deneyimi.' },
    { icon: '✈️', title: 'Havalimanı Lounge\'ları', desc: 'Premium yolcu deneyimi için interaktif eğlence çözümleri.' },
    { icon: '🚗', title: 'Araç Servis Merkezleri', desc: 'Araç bakımı beklerken çocukların keyifle vakit geçirmesi.' },
  ],
};

const BeklemePage = () => <IndustryPage {...data} />;
export default BeklemePage;
