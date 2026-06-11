import React from 'react';
import IndustryPage from '../../components/IndustryPage';

const data = {
  badge: 'Konaklama Sektörü',
  badgeColor: 'bg-white/20 text-white',
  heroGradient: 'bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-500',
  heroIcon: '🏨',
  title: 'Oteller &',
  highlight: 'Tatil Köyleri İçin Aile Deneyimi',
  description:
    'Ailelerin tercih ettiği otel olun. Çocuklara yönelik interaktif oyun alanları ile misafir memnuniyetini ve tekrar tercih oranlarını artırın.',
  stats: [
    { value: '%90', label: 'Aileli Misafir Memnuniyeti' },
    { value: '+2 Gün', label: 'Ortalama Konaklama Uzaması' },
    { value: '5★', label: 'TripAdvisor Aile Puanı' },
    { value: '%65', label: 'Tekrar Rezervasyon Oranı' },
  ],
  benefits: [
    {
      icon: '🌴',
      bg: 'bg-teal-50',
      title: 'Premium Misafir Deneyimi',
      desc: 'Ailelerin tatil kararını etkileyen en önemli faktörlerden biri: çocuklara özel aktiviteler.',
    },
    {
      icon: '🔐',
      bg: 'bg-emerald-50',
      title: 'Güvenli Oyun Ortamı',
      desc: 'Ebeveynler havuz kenarında dinlenirken çocukların güvenli bir şekilde eğlenmesini sağlayın.',
    },
    {
      icon: '🌍',
      bg: 'bg-cyan-50',
      title: 'Çok Dilli İçerik',
      desc: 'Yabancı misafirler için kendi dillerinde içerik sunarak uluslararası aile misafirlerini çekin.',
    },
    {
      icon: '📸',
      bg: 'bg-blue-50',
      title: 'Fotoğraflanabilir Anlar',
      desc: 'Sosyal medyada paylaşılan tatil anıları ile organik pazarlama fırsatı yaratın.',
    },
    {
      icon: '🏅',
      bg: 'bg-yellow-50',
      title: 'Ödüllü Sertifikasyon',
      desc: '"Aile Dostu Otel" sertifikaları ve ödülleri için gerekli kriterleri karşılayın.',
    },
    {
      icon: '💰',
      bg: 'bg-orange-50',
      title: 'Yüksek ROI',
      desc: 'Uzayan konaklama süreleri ve tekrar rezervasyonlarla yatırım getirisi hızla geri döner.',
    },
  ],
  useCases: [
    { icon: '🏖️', title: 'Tatil Köyleri', desc: 'Yoğun tatil sezonlarında çocuklara nitelikli aktivite.' },
    { icon: '🏙️', title: 'Şehir Otelleri', desc: 'İş seyahatlerinde ailesiyle gelen misafirler için değer katın.' },
    { icon: '🧖', title: 'Spa & Resort Oteller', desc: 'Ebeveynler spa\'dayken çocuklar güvende ve eğlencede.' },
    { icon: '🎿', title: 'Dağ & Kış Otelleri', desc: 'Kötü hava koşullarında iç mekân eğlence alternatifi.' },
  ],
};

const OtellerPage = () => <IndustryPage {...data} />;
export default OtellerPage;
