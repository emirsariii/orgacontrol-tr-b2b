import React from 'react';
import IndustryPage from '../../components/IndustryPage';

const data = {
  badge: 'Eğitim Sektörü',
  badgeColor: 'bg-white/20 text-white',
  heroGradient: 'bg-gradient-to-br from-green-700 via-green-600 to-lime-500',
  heroIcon: '🏫',
  title: 'Okullar &',
  highlight: 'Eğitim Kurumları İçin İnteraktif Öğrenme',
  description:
    'Eğitimi oyuna dönüştürün. İnteraktif dijital sistemler ile öğrencilerin dikkatini çekin, öğrenmeyi eğlenceli hale getirin ve kurumsal imajınızı güçlendirin.',
  stats: [
    { value: '%75', label: 'Öğrenci Katılım Artışı' },
    { value: '3x', label: 'Daha Etkin Öğrenme' },
    { value: '%90', label: 'Veli Memnuniyeti' },
    { value: '0', label: 'Kağıt İsrafı' },
  ],
  benefits: [
    {
      icon: '🧠',
      bg: 'bg-green-50',
      title: 'Eğitici İçerikler',
      desc: 'Müfredata uygun interaktif oyunlar ve eğitici uygulamalar ile öğrenmeyi destekleyin.',
    },
    {
      icon: '🤝',
      bg: 'bg-lime-50',
      title: 'Sosyal Gelişim',
      desc: 'Çok oyunculu oyunlar ile çocukların sosyal becerilerini ve takım çalışmasını güçlendirin.',
    },
    {
      icon: '♿',
      bg: 'bg-blue-50',
      title: 'Kapsayıcı Tasarım',
      desc: 'Her gelişim seviyesine ve yeteneğe uygun içerik seçenekleri. Özel gereksinimli öğrencilere de uyumlu.',
    },
    {
      icon: '📚',
      bg: 'bg-cyan-50',
      title: 'Müfredat Entegrasyonu',
      desc: 'Matematik, dil, fen ve sanat içerikleri ile sınıf öğrenimini destekleyin.',
    },
    {
      icon: '🔒',
      bg: 'bg-orange-50',
      title: 'Güvenli Dijital Ortam',
      desc: 'Çocuk güvenliği odaklı içerik filtresi. İnternet bağlantısı gerektirmeyen offline modda çalışabilir.',
    },
    {
      icon: '📊',
      bg: 'bg-purple-50',
      title: 'İlerleme Takibi',
      desc: 'Öğrenci etkileşimlerini izleyin, hangi içeriklerin daha ilgi çekici olduğunu analiz edin.',
    },
  ],
  useCases: [
    { icon: '🧒', title: 'Anaokulu & Kreşler', desc: '2-6 yaş arası çocuklar için gelişim odaklı interaktif oyun.' },
    { icon: '📖', title: 'İlkokullar', desc: 'Teneffüs ve serbest zaman aktiviteleri için dijital köşe.' },
    { icon: '🎒', title: 'Özel Dershaneler', desc: 'Bekleme salonlarında öğrencileri motive eden içerikler.' },
    { icon: '🏃', title: 'Spor & Etkinlik Merkezleri', desc: 'Aktivite aralarında çocukların enerjisini yönetin.' },
  ],
};

const OkullarPage = () => <IndustryPage {...data} />;
export default OkullarPage;
