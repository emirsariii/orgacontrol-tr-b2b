import React from 'react';
import IndustryPage from '../../components/IndustryPage';

const data = {
  badge: 'Perakende & AVM',
  badgeColor: 'bg-white/20 text-white',
  heroGradient: 'bg-gradient-to-br from-violet-700 via-violet-600 to-purple-500',
  heroIcon: '🛍️',
  title: 'Alışveriş Merkezleri &',
  highlight: 'Perakende Mağazalar İçin Dijital Deneyim',
  description:
    'Alışveriş merkezlerinde ve perakende mağazalarda çocuklu ailelerin daha uzun süre kalmasını sağlayın. Oyun alanları ile müşteri bağlılığını ve harcamayı artırın.',
  stats: [
    { value: '+%45', label: 'Ortalama Mağazada Geçirilen Süre' },
    { value: '%70', label: 'Aileli Müşteri Memnuniyeti' },
    { value: '2x', label: 'Tekrar Ziyaret Oranı' },
    { value: '%35', label: 'Harcama Artışı' },
  ],
  benefits: [
    { icon: '👨‍👩‍👧', bg: 'bg-violet-50', title: 'Aile Dostu Ortam', desc: 'Çocuklu ailelerin tercihi haline gelin. Ebeveynler alışveriş yaparken çocuklar güvenle oynar.' },
    { icon: '📈', bg: 'bg-purple-50', title: 'Ciro Artışı', desc: 'Daha uzun mağazada kalma süresi doğrudan daha fazla satın alma anlamına gelir.' },
    { icon: '🎯', bg: 'bg-pink-50', title: 'Hedefli İçerik', desc: 'Kampanyalarınıza ve marka kimliğinize göre içerikleri anında güncelleyin.' },
    { icon: '🛡️', bg: 'bg-indigo-50', title: 'Güvenli Oyun Alanı', desc: 'Tamamen güvenli, köşesiz tasarım. ISO standartlarına uygun malzemeler.' },
    { icon: '🔄', bg: 'bg-teal-50', title: 'Sürekli Yenilik', desc: 'Düzenli içerik güncellemeleriyle müşterileriniz her ziyarette yeni deneyim yaşar.' },
    { icon: '💼', bg: 'bg-amber-50', title: 'Sponsorluk Fırsatı', desc: 'Oyun sistemleri üzerinde marka sponsorluğu ile ekstra gelir elde edin.' },
  ],
  useCases: [
    { icon: '🏬', title: 'AVM Ortak Alanları', desc: 'Ziyaretçi akışını artıran merkezi oyun bölgeleri.' },
    { icon: '👗', title: 'Giyim Mağazaları', desc: 'Ebeveynler alışveriş yaparken çocuklara özel köşe.' },
    { icon: '🪑', title: 'Mobilya Mağazaları', desc: 'Ailelerin rahat gezmesini sağlayan çocuk alanı.' },
    { icon: '🧸', title: 'Oyuncak Mağazaları', desc: 'Ürünleri deneyimletecek interaktif oyun ekranları.' },
  ],
};

const AlisverişPage = () => <IndustryPage {...data} />;
export default AlisverişPage;
