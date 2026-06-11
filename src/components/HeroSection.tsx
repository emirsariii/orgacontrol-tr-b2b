import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-orange-50 pt-20 pb-20 lg:pt-32 lg:pb-40">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2"></div>

      {/* Main container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6 animate-fade-in">
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 bg-clip-text text-transparent">
                Çocuklar Oynar,
              </span>
              <br />
              <span className="text-gray-900">Ebeveynler Güvenir,</span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent">
                Siz Kazanırsınız
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 max-w-xl">
              Bir çocuğun bekleme salonunda veya mağazanızda sıkılması, ebeveynin stresini ikiye katlar — ve bu his
              kurumunuza mal olur. Dokunmatik ekranlar ve interaktif oyunlarla tasarlanan dijital çocuk alanlarımız,
              minik misafirleri bekleme süresince gerçekten meşgul eder. Çocuk odaklanır, ebeveyn nefes alır, ortam
              sakinleşir. Sonuç? Daha dingin bir alan, daha memnun müşteriler ve markanız hakkında dışarı taşınan
              kusursuz bir deneyim.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => navigate('/katalog')}
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-out"
              >
                Kataloğu İncele
                <ChevronRight className="ml-2 w-5 h-5" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 shadow-md hover:shadow-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 ease-out"
              >
                Bizimle İletişime Geçin
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
            </div>



          </div>

          {/* Right Image Area */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-orange-400 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 transform hover:scale-105 transition-transform duration-500">
                <div className="aspect-square bg-gradient-to-br from-blue-100 via-purple-100 to-orange-100 rounded-2xl flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <svg
                      viewBox="0 0 400 400"
                      className="w-full h-full"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-label="Hastane bekleme salonu interaktif oyun ekranı"
                      role="img"
                    >
                      <defs>
                        <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 0.1 }} />
                          <stop offset="100%" style={{ stopColor: '#F97316', stopOpacity: 0.1 }} />
                        </linearGradient>
                        <linearGradient id="screenContentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" style={{ stopColor: '#93C5FD', stopOpacity: 1 }} />
                          <stop offset="50%" style={{ stopColor: '#DDD6FE', stopOpacity: 1 }} />
                          <stop offset="100%" style={{ stopColor: '#FED7AA', stopOpacity: 1 }} />
                        </linearGradient>
                      </defs>

                      <rect width="400" height="400" fill="url(#screenGradient)" />

                      <rect x="50" y="30" width="300" height="340" rx="30" fill="white" stroke="#1F2937" strokeWidth="3" />
                      <rect x="55" y="35" width="290" height="290" rx="25" fill="url(#screenContentGradient)" />

                      <circle cx="120" cy="100" r="35" fill="#FF6B6B" opacity="0.9" />
                      <circle cx="280" cy="110" r="40" fill="#4ECDC4" opacity="0.9" />
                      <circle cx="200" cy="180" r="38" fill="#FFE66D" opacity="0.9" />
                      <circle cx="90" cy="260" r="32" fill="#95E1D3" opacity="0.9" />
                      <circle cx="310" cy="260" r="36" fill="#C7CEEA" opacity="0.9" />

                      <text x="120" y="110" fontSize="28" textAnchor="middle" dominantBaseline="middle">
                        🎮
                      </text>
                      <text x="280" y="120" fontSize="28" textAnchor="middle" dominantBaseline="middle">
                        🎨
                      </text>
                      <text x="200" y="190" fontSize="28" textAnchor="middle" dominantBaseline="middle">
                        🎵
                      </text>
                      <text x="90" y="270" fontSize="28" textAnchor="middle" dominantBaseline="middle">
                        📚
                      </text>
                      <text x="310" y="270" fontSize="28" textAnchor="middle" dominantBaseline="middle">
                        🧩
                      </text>

                      <rect x="140" y="335" width="120" height="25" rx="12" fill="#374151" />
                      <circle cx="200" cy="347.5" r="5" fill="#1F2937" />

                      <rect x="65" y="45" width="8" height="8" rx="2" fill="#3B82F6" opacity="0.6" />
                      <rect x="80" y="45" width="8" height="8" rx="2" fill="#3B82F6" opacity="0.4" />
                      <rect x="305" y="45" width="8" height="8" rx="2" fill="#F97316" opacity="0.6" />
                    </svg>
                  </div>
                </div>

                <p className="mt-6 text-center text-gray-600 font-medium text-sm">
                  Hastane bekleme salonu interaktif oyun ekranı
                </p>
              </div>

              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-orange-200 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default HeroSection;
