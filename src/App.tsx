import {useEffect, useState} from 'react';
import {
  ARTWORKS,
  Artwork,
  CommissionMediumId,
  DisciplineId,
} from './data/artworks';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {ParallaxGallery} from './components/ParallaxGallery';
import {ArtworkLightbox} from './components/ArtworkLightbox';
import {DisciplinesAndProcess} from './components/DisciplinesAndProcess';
import {CommissionStudio} from './components/CommissionStudio';
import {Footer} from './components/Footer';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<DisciplineId>('all');
  const [lightboxArtwork, setLightboxArtwork] = useState<Artwork | null>(null);
  const [selectedMedium, setSelectedMedium] = useState<CommissionMediumId>('ink-graphite');
  const [referencedArtwork, setReferencedArtwork] = useState<Artwork | null>(null);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const featuredWorks = ARTWORKS.filter((item) => item.featuredInHero);

  const scrollToCommissions = () => {
    document.getElementById('commissions')?.scrollIntoView({behavior: 'smooth'});
  };

  const handleCommissionFromArtwork = (artwork: Artwork) => {
    setSelectedMedium(artwork.commissionMedium);
    setReferencedArtwork(artwork);
    setLightboxArtwork(null);
    window.setTimeout(() => {
      scrollToCommissions();
    }, 80);
  };

  const handleSelectDiscipline = (mediumId: CommissionMediumId) => {
    setSelectedMedium(mediumId);
    scrollToCommissions();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F4F5] flex flex-col">
      <Navbar onNavigateCommission={scrollToCommissions} />

      <main className="flex-1">
        <HeroSection
          featuredWorks={featuredWorks}
          onSelectArtwork={setLightboxArtwork}
          onStartCommission={scrollToCommissions}
        />

        <ParallaxGallery
          artworks={ARTWORKS}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectArtwork={setLightboxArtwork}
          onRequestSimilar={handleCommissionFromArtwork}
        />

        <DisciplinesAndProcess onSelectDisciplineForCommission={handleSelectDiscipline} />

        <CommissionStudio
          selectedMedium={selectedMedium}
          onMediumChange={setSelectedMedium}
          referencedArtwork={referencedArtwork}
          onClearReference={() => setReferencedArtwork(null)}
        />
      </main>

      <Footer />

      <ArtworkLightbox
        artwork={lightboxArtwork}
        artworks={ARTWORKS}
        onClose={() => setLightboxArtwork(null)}
        onSelectArtwork={setLightboxArtwork}
        onCommissionFromArtwork={handleCommissionFromArtwork}
      />
    </div>
  );
}
