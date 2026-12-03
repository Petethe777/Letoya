import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, ArrowUpRight, X} from 'lucide-react';
import {Artwork} from '../data/artworks';
import {ResilientImage} from './ResilientImage';

interface ArtworkLightboxProps {
  artwork: Artwork | null;
  artworks: Artwork[];
  onClose: () => void;
  onSelectArtwork: (artwork: Artwork) => void;
  onCommissionFromArtwork: (artwork: Artwork) => void;
}

export function ArtworkLightbox({
  artwork,
  artworks,
  onClose,
  onSelectArtwork,
  onCommissionFromArtwork,
}: ArtworkLightboxProps) {
  const [compareMode, setCompareMode] = useState<'primary' | 'secondary' | 'split'>('primary');
  const [splitPercent, setSplitPercent] = useState(50);

  useEffect(() => {
    setCompareMode('primary');
    setSplitPercent(50);
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = artworks.findIndex((a) => a.id === artwork.id);
        if (idx !== -1) {
          onSelectArtwork(artworks[(idx + 1) % artworks.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = artworks.findIndex((a) => a.id === artwork.id);
        if (idx !== -1) {
          onSelectArtwork(artworks[(idx - 1 + artworks.length) % artworks.length]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [artwork, artworks, onClose, onSelectArtwork]);

  if (!artwork) return null;

  const currentIndex = artworks.findIndex((a) => a.id === artwork.id);
  const prevArtwork = artworks[(currentIndex - 1 + artworks.length) % artworks.length];
  const nextArtwork = artworks[(currentIndex + 1) % artworks.length];

  const hasCompare = Boolean(artwork.compareImageSrc && artwork.compareLabels);

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.2}}
        className="fixed inset-0 z-50 bg-[#050505]/94 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${artwork.title} exhibition view`}
      >
        <motion.div
          key={artwork.id}
          initial={{opacity: 0, scale: 0.98}}
          animate={{opacity: 1, scale: 1}}
          exit={{opacity: 0, scale: 0.98}}
          transition={{duration: 0.22}}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[1160px] max-h-[92vh] bg-[#111111] text-white border border-zinc-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* High-contrast Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/70 hover:bg-[#E11D48] text-white border border-zinc-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: High-Resolution Media Frame */}
          <div className="lg:col-span-7 relative bg-[#080808] flex flex-col justify-between min-h-[340px] lg:min-h-[580px]">
            <div className="relative flex-1 flex items-center justify-center p-4 md:p-6 overflow-hidden">
              {hasCompare && compareMode === 'split' && artwork.compareImageSrc ? (
                <div className="relative w-full max-h-[64vh] aspect-square rounded-xl overflow-hidden select-none border border-zinc-800">
                  <ResilientImage
                    src={artwork.compareImageSrc}
                    alt={artwork.compareLabels?.secondary ?? 'Reference view'}
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-contain bg-black"
                  />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{clipPath: `inset(0 ${100 - splitPercent}% 0 0)`}}
                  >
                    <ResilientImage
                      src={artwork.imageSrc}
                      alt={artwork.compareLabels?.primary ?? artwork.title}
                      loading="eager"
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#E11D48]"
                    style={{left: `${splitPercent}%`}}
                  />
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={splitPercent}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label="Compare recreation and inspiration"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />
                  <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/80 text-[11px] font-mono text-white">
                    {artwork.compareLabels?.primary}
                  </div>
                  <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/80 text-[11px] font-mono text-zinc-200">
                    {artwork.compareLabels?.secondary}
                  </div>
                </div>
              ) : (
                <ResilientImage
                  src={
                    hasCompare && compareMode === 'secondary' && artwork.compareImageSrc
                      ? artwork.compareImageSrc
                      : artwork.imageSrc
                  }
                  alt={artwork.title}
                  loading="eager"
                  className="max-h-[64vh] w-auto max-w-full object-contain rounded-lg"
                />
              )}
            </div>

            {/* Bottom Media Controls Bar */}
            <div className="px-5 py-3.5 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-3 bg-[#0D0D0D]">
              {hasCompare && artwork.compareLabels ? (
                <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setCompareMode('primary')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      compareMode === 'primary'
                        ? 'bg-white text-black'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {artwork.compareLabels.primary}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareMode('secondary')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      compareMode === 'secondary'
                        ? 'bg-white text-black'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {artwork.compareLabels.secondary}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareMode('split')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      compareMode === 'split'
                        ? 'bg-[#E11D48] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Split Slider
                  </button>
                </div>
              ) : (
                <span className="text-xs font-mono text-zinc-400">
                  {artwork.catalogNo} · {artwork.handle}
                </span>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => onSelectArtwork(prevArtwork)}
                  aria-label="Previous artwork"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectArtwork(nextArtwork)}
                  aria-label="Next artwork"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Monograph Details */}
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[42vh] lg:max-h-[92vh]">
            <div className="space-y-6 pr-6">
              <div>
                <p className="text-xs font-mono text-zinc-400">
                  {artwork.catalogNo} · {artwork.disciplineLabel} · {artwork.year}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mt-2 leading-tight">
                  {artwork.title}
                </h2>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">{artwork.story}</p>

              <dl className="grid grid-cols-1 gap-3 pt-4 border-t border-zinc-800 text-xs">
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/60">
                  <dt className="text-zinc-500">Medium</dt>
                  <dd className="text-zinc-200 text-right">{artwork.medium}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/60">
                  <dt className="text-zinc-500">Dimensions</dt>
                  <dd className="text-zinc-200 text-right font-mono tabular-nums">
                    {artwork.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/60">
                  <dt className="text-zinc-500">Studio Time</dt>
                  <dd className="text-zinc-200 text-right font-mono tabular-nums">
                    {artwork.craftTime}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <dt className="text-zinc-500">Studio Credit</dt>
                  <dd className="text-zinc-200 text-right">{artwork.handle}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 space-y-3">
              <p className="text-xs text-zinc-400 leading-relaxed">{artwork.commissionPrompt}</p>
              <button
                type="button"
                onClick={() => onCommissionFromArtwork(artwork)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors cursor-pointer"
              >
                <span>Commission a Piece Like This</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
