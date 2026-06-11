import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-kids-pattern flex items-center justify-center px-4">
      <div className="text-center max-w-lg mx-auto">

        {/* Büyük emoji */}
        <div className="text-[120px] leading-none mb-4 animate-float select-none">
          🔍
        </div>

        {/* 404 */}
        <h1 className="text-8xl font-black text-gradient mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
          404
        </h1>

        <h2 className="text-2xl font-extrabold text-slate-800 mb-3" style={{ fontFamily: 'Nunito, sans-serif' }}>
          Sayfa Bulunamadı
        </h2>

        <p className="text-slate-500 text-base leading-relaxed mb-8">
          Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.
          Ana sayfaya dönerek devam edebilirsiniz.
        </p>

        {/* Butonlar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            <Home className="w-4 h-4" />
            Ana Sayfaya Dön
          </button>
          <button
            onClick={() => navigate(-1)}
            className="btn-secondary"
          >
            <ArrowLeft className="w-4 h-4" />
            Geri Git
          </button>
        </div>

        {/* Hızlı linkler */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
            Popüler Sayfalar
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: 'Ürünler', href: '/urunler/magic-wall' },
              { label: 'Galeri', href: '/galeri' },
              { label: 'Kampanyalar', href: '/kampanyalar' },
              { label: 'İletişim', href: '/iletisim' },
              { label: 'SSS', href: '/sss' },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => navigate(link.href)}
                className="px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50
                           hover:bg-blue-100 rounded-full transition-colors border border-blue-100"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
