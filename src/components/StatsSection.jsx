import React, { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: 500,  suffix: '+', label: 'Kurulu Sistem',       desc: 'Türkiye ve Avrupa genelinde' },
  { value: 12,   suffix: '+', label: 'Yıllık Deneyim',      desc: 'İnteraktif oyun sistemleri' },
  { value: 98,   suffix: '%', label: 'Müşteri Memnuniyeti', desc: 'Yıllık servis anketleri' },
  { value: 4,    suffix: '',  label: 'Ürün Serisi',          desc: 'Her mekâna özel çözüm' },
];

// Sayaç animasyonu hook'u
const useCounter = (target, duration = 1800, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
};

const StatCard = ({ stat, animate }) => {
  const count = useCounter(stat.value, 1600, animate);
  return (
    <div className="flex flex-col items-center text-center px-4 py-6">
      <div className="text-4xl sm:text-5xl font-extrabold text-white mb-1 tabular-nums">
        {animate ? count : 0}
        <span className="text-orange-400">{stat.suffix}</span>
      </div>
      <div className="text-base font-semibold text-white/90 mb-1">{stat.label}</div>
      <div className="text-xs text-white/55">{stat.desc}</div>
    </div>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Rakamlarla OrgaControl Türkiye"
      className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 py-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
