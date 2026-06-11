import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

const VideoSection = () => {
  const videoRef                    = useRef(null);
  const [playing, setPlaying]       = useState(false);
  const [muted,   setMuted]         = useState(false);
  const [started, setStarted]       = useState(false); // İlk kez play'e basıldı mı?

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
      setStarted(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(!muted);
  };

  const openFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) videoRef.current.requestFullscreen();
  };

  return (
    <section className="py-20 lg:py-28 bg-gray-900 relative overflow-hidden">

      {/* Arka plan deseni */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Renk blob'ları */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Başlık */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-black uppercase tracking-widest
                           text-blue-400 bg-blue-900/40 px-4 py-1.5 rounded-full mb-4">
            Ürünü Keşfet
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Çocuklar Eğleniyor,{' '}
            <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
              Siz Kazanıyorsunuz
            </span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            Bekleme alanlarını interaktif oyun bölgelerine dönüştüren sistemlerimizi
            gerçek kurulum ortamında izleyin.
          </p>
        </div>

        {/* Video Player */}
        <div className="relative max-w-3xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black aspect-video group">

            {/* Video elementi */}
            <video
              ref={videoRef}
              src="/video.mp4"
              className="w-full h-full object-cover"
              playsInline
              preload="metadata"
              onEnded={() => setPlaying(false)}
            />

            {/* Overlay — sadece başlamamışsa ya da duruyorsa göster */}
            {!playing && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <button
                  onClick={togglePlay}
                  aria-label="Videoyu oynat"
                  className="relative group/btn"
                >
                  {/* Ping halkası */}
                  <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
                  <div className="relative w-20 h-20 rounded-full bg-white flex items-center
                                   justify-center shadow-2xl
                                   group-hover/btn:scale-110 transition-transform duration-200">
                    <Play className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" />
                  </div>
                </button>

                {/* Etiket */}
                {!started && (
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs
                                     font-semibold px-3 py-1.5 rounded-full">
                      🎬 OrgaControl — Ürün Tanıtım Videosu
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Kontrol çubuğu — video başladıktan sonra hover'da görünür */}
            {started && (
              <div className="absolute bottom-0 left-0 right-0 p-4
                              bg-gradient-to-t from-black/80 to-transparent
                              opacity-0 group-hover:opacity-100 transition-opacity duration-200
                              flex items-center gap-3">
                {/* Play/Pause */}
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full
                             flex items-center justify-center text-white transition-colors"
                >
                  {playing
                    ? <Pause className="w-4 h-4" fill="currentColor" />
                    : <Play  className="w-4 h-4 ml-0.5" fill="currentColor" />
                  }
                </button>

                {/* Ses */}
                <button
                  onClick={toggleMute}
                  className="w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full
                             flex items-center justify-center text-white transition-colors"
                >
                  {muted
                    ? <VolumeX className="w-4 h-4" />
                    : <Volume2 className="w-4 h-4" />
                  }
                </button>

                <div className="flex-1" />

                {/* Tam ekran */}
                <button
                  onClick={openFullscreen}
                  className="w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full
                             flex items-center justify-center text-white transition-colors"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Alt özellik satırı */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { icon: '⏱️', text: 'Kurulum: 1 Gün' },
              { icon: '🔧', text: 'Bakım: Yıllık' },
              { icon: '✅', text: 'Garanti: 5 Yıl' },
            ].map((f) => (
              <div
                key={f.text}
                className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3
                           flex items-center gap-3 text-center justify-center"
              >
                <span className="text-xl">{f.icon}</span>
                <span className="text-white/80 text-sm font-semibold">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
