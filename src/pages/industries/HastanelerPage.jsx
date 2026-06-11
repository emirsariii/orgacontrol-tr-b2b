import React from 'react';
import IndustryPage from '../../components/IndustryPage';

const data = {
  badge: 'Sağlık Sektörü',
  badgeColor: 'bg-white/20 text-white',
  heroGradient: 'bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-600',
  heroIcon: '🏥',
  title: 'Hastaneler &',
  highlight: 'Klinikler İçin Dijital Çözümler',
  description:
    'Hasta deneyimini dönüştürün. Bekleme sürelerini daha konforlu ve verimli hale getiren interaktif oyun sistemleri ile küçük hastaların ve ailelerinin stresini azaltın.',
  stats: [
    { value: '%40', label: 'Algılanan Bekleme Süresi Azalması' },
    { value: '%85', label: 'Hasta Memnuniyeti Artışı' },
    { value: '0', label: 'Fiziksel Temas Gerektiren Yüzey' },
    { value: '7/24', label: 'Kesintisiz Çalışma' },
  ],
  benefits: [
    {
      icon: '🦠',
      bg: 'bg-blue-50',
      title: 'Hijyenik Tasarım',
      desc: 'Dokunmatik sensörler antimikrobiyal yüzeylerle kaplıdır. Hastane standartlarına uygun temizleme protokolleri desteklenir.',
    },
    {
      icon: '😌',
      bg: 'bg-cyan-50',
      title: 'Stres Azaltma',
      desc: 'Çocuklar oyuna dalarken ebeveynler de rahatlar. Bekleme odası algısı kökten değişir.',
    },
    {
      icon: '🔇',
      bg: 'bg-indigo-50',
      title: 'Sessiz Etkileşim',
      desc: 'Kulaklık gerektirmez; hastane sessizlik kurallarına tam uyumlu sessiz oyun deneyimi.',
    },
    {
      icon: '📊',
      bg: 'bg-green-50',
      title: 'Kullanım Raporları',
      desc: 'Hangi içeriklerin en çok ilgi gördüğünü, kaç çocuğun etkileşime geçtiğini anlık izleyin.',
    },
    {
      icon: '🎨',
      bg: 'bg-orange-50',
      title: 'Marka Uyumu',
      desc: 'Hastane logosu, renkleri ve mesajlarıyla özelleştirilebilir arayüz tasarımı.',
    },
    {
      icon: '🔧',
      bg: 'bg-purple-50',
      title: 'Kolay Bakım',
      desc: 'Hareketli parça yok, arıza riski minimum. Uzaktan yazılım güncellemesi mümkün.',
    },
  ],
  useCases: [
    { icon: '👶', title: 'Pediatri Bekleme Odaları', desc: 'Çocuklara özel yaş gruplarına göre içerik katmanlaması.' },
    { icon: '🦷', title: 'Diş Klinikleri', desc: 'Diş hekimi korkusunu azaltan oyunlarla rahat bir bekleme deneyimi.' },
    { icon: '🩺', title: 'Poliklinikler', desc: 'Yoğun bekleme ortamlarında zaman algısını iyileştirin.' },
    { icon: '🏨', title: 'Özel Hastaneler', desc: 'Premium bekleme alanı konseptiyle kurumsal imaj güçlendirme.' },
  ],
};

const HastanelerPage = () => <IndustryPage {...data} />;
export default HastanelerPage;
