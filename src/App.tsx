import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { AmbientDecor } from './components/AmbientDecor';
import { ClosingSection } from './components/ClosingSection';
import { FestivitiesCarousel } from './components/FestivitiesCarousel';
import { GrandReception } from './components/GrandReception';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { OpeningCover } from './components/OpeningCover';
import { OurStoryCarousel } from './components/OurStoryCarousel';
import { SaveTheDateScroll } from './components/SaveTheDateScroll';
import { WEDDING_INFO } from './data/weddingData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { preloadAndRasterizeAssets, type PrerenderedAssets } from './utils/assetRasterizer';

export default function App() {
  const [assets, setAssets] = useState<PrerenderedAssets | null>(null);
  const [loadProgress, setLoadProgress] = useState(8);
  const [ready, setReady] = useState(false);
  const [bookOpened, setBookOpened] = useState(false);
  const [coverDismissed, setCoverDismissed] = useState(false);
  const [petalBurstSignal, setPetalBurstSignal] = useState(0);

  const { isPlaying, startWithFadeIn, togglePlay } = useAudioPlayer(WEDDING_INFO.musicUrl);

  useEffect(() => {
    let mounted = true;
    preloadAndRasterizeAssets((pct) => {
      if (mounted) setLoadProgress(pct);
    }).then((loaded) => {
      if (!mounted) return;
      setAssets(loaded);
      setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleOpenInvite = () => {
    setBookOpened(true);
    setPetalBurstSignal((s) => s + 1);
    startWithFadeIn();
  };

  const handleScrollToSaveTheDate = () => {
    const target = document.getElementById('save-the-date');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full paper-texture text-[#3a151d] overflow-x-hidden">
      {/* Stage 1: Preloader & 3D Wine-Velvet Book Cover */}
      {!coverDismissed && (
        <OpeningCover
          ready={ready}
          loadProgress={loadProgress}
          assets={assets}
          onOpen={handleOpenInvite}
          onTransitionComplete={() => setCoverDismissed(true)}
        />
      )}

      {/* Ambient Marigold Garlands, Parallax Corner Roses & Falling Petals */}
      {assets && bookOpened && (
        <AmbientDecor assets={assets} petalBurstSignal={petalBurstSignal} />
      )}

      {/* Small Play/Pause Music Button */}
      {bookOpened && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="fixed bottom-4 right-4 z-40 min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-[#6e1f2f]/90 text-[#f5df9f] border border-[#e6c67c]/75 shadow-[0_8px_22px_rgba(58,14,24,0.3)] backdrop-blur-sm flex items-center justify-center hover:bg-[#5b1725] active:scale-95 transition-all cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[1px]" />}
        </button>
      )}

      {/* Main Seamless Vertical Scroll Invitation */}
      {assets && (
        <main
          className="relative z-10 w-full max-w-[480px] mx-auto transition-transform duration-1000"
          style={{
            transform: bookOpened ? 'scale3d(1,1,1)' : 'scale3d(0.95,0.95,1)',
          }}
        >
          {/* 2. First Page (Hero Screen, 100dvh) */}
          <HeroSection
            opened={bookOpened}
            blurredHeroPhoto={assets.heroArchBlurredPhoto}
            onScrollNext={handleScrollToSaveTheDate}
          />

          {/* 3. Save the Date (Interactive Pull-to-Reveal Scroll) */}
          <SaveTheDateScroll
            roseCrisp={assets.roseWineCrisp}
            petalSprite={assets.petalSprite}
            onCelebrateBurst={() => setPetalBurstSignal((s) => s + 1)}
          />

          {/* 4. Wedding Festivities (Looping 3D Card Carousel) */}
          <FestivitiesCarousel ceremonyScenes={assets.ceremonyScenes} />

          {/* 5. Our Story (Swipeable 3D Photo Gallery) */}
          <OurStoryCarousel />

          {/* 6. Grand Reception (Deep Wine Card) */}
          <GrandReception
            roseBlushCrisp={assets.roseBlushCrisp}
            roseWineCrisp={assets.roseWineCrisp}
          />

          {/* 7. Location & Navigation */}
          <LocationSection />

          {/* 8. Closing */}
          <ClosingSection />
        </main>
      )}
    </div>
  );
}
