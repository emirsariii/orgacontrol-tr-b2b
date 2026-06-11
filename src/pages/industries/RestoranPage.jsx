import React from 'react';
import IndustryPage from '../../components/IndustryPage';

const data = {
  badge: 'Yeme & İçme',
  badgeColor: 'bg-white/20 text-white',
  heroGradient: 'bg-gradient-to-br from-rose-600 via-rose-500 to-orange-400',
  heroIcon: '🍽️',
  title: 'Restoranlar &',
  highlight: 'Kafeler İçin Çocuk Köşesi',
  description:
    'Çocuklu aileleri mekanınıza çekin ve daha uzun süre oturtun. Mutlu çocuklar, rahat ebeveynler ve artan masa başı süreleri ile cironuzu büyütün.',
  stats: [
    { value: '+%50', label: 'Masa Başı Geçirilen Süre' },
    { value: '%80', label: 'Aileli Müşteri Tekrar Ziyaret' },
    { value: '+%40', label: 'Ortalama Hesap Tutarı' },
    { value: '5★', label: 'Google Yorumlarında Aile Skoru' },
  ],
  benefits: [
    {
      icon: '🍕',
      bg: 'bg-rose-50',
      title: 'Daha Uzun Oturma Süresi',
      desc: 'Çocuklar eğlenirken ebeveynler yemeklerini rahatlıkla bitirir. Masa başı süre artar, hesap yükselir.',
    },
    {
      icon: '🌟',
      bg: 'bg-orange-50',
      title: 'Sosyal Medyada Yayılım',
      desc: '"Çocuk dostu mekan" etiketiyle organik sosyal medya paylaşımları ve ücretsiz reklam.',
    },
    {
      icon: '📅',
      bg: 'bg-amber-50',
      title: 'Rezervasyon Artışı',
      desc: 'Çocuklu ailelerin ilk tercihi haline gelerek hafta sonu doluluk oranını artırın.',
    },
    {
      icon: '🧹',
      bg: 'bg-green-50',
      title: 'Temiz & Bakımlı',
      desc: 'Geleneksel oyuncaklara kıyasla çok daha hijyenik. Silip temizlemek yeterli.',
    },
    {
      icon: '🎭',
      bg: 'bg-blue-50',
      title: 'Mevsimsel Temalar',
      desc: 'Bayramlar, tatiller ve özel günler için içerikleri güncelleyin; her ziyaret farklı deneyim.',
    },
    {
      icon: '🏆',
      bg: 'bg-purple-50',
      title: 'Rekabet Avantajı',
      desc: 'Rakiplerinizden ayrışın. "Çocuklarla gidilecek en iyi mekan" listelerinde yer alın.',
    },
  ],
  useCases: [
    { icon: '🍔', title: 'Fast Food Zincirleri', desc: 'Aile menüleri ile sinerji yaratacak dijital oyun köşesi.' },
    { icon: '☕', title: 'Kafeler', desc: 'Uzun kahve molalarında çocuklar eğlenirken ebeveynler dinlenir.' },
    { icon: '🍣', title: 'Restoran Zincirleri', desc: 'Zincir mağazalarda standart çocuk deneyimi için merkezi yönetim.' },
    { icon: '🎂', title: 'Doğum Günü Mekanları', desc: 'Parti organizasyonları için interaktif oyun sistemleri.' },
  ],
};

const RestoranPage = () => <IndustryPage {...data} />;
export default RestoranPage;
