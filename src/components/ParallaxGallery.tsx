import {useRef} from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {ArrowUpRight, Layers} from 'lucide-react';
import {
  Artwork,
  DISCIPLINE_FILTERS,
  DisciplineId,
} from '../data/artworks';
import {ResilientImage} from './ResilientImage';

interface ParallaxGalleryProps {
  artworks: Artwork[];
  activeFilter: DisciplineId;
  onFilterChange: (filter: DisciplineId) => void;
  onSelectArtwork: (artwork: Artwork) => void;
  onRequestSimilar: (artwork: Artwork) => void;
}

interface GalleryCardProps {
  artwork: Artwork;
  onSelect: (artwork: Artwork) => void;
  onRequestSimilar: (artwork: Artwork) => void;
}

function GalleryCard({artwork, onSelect, onRequestSimilar}: GalleryCardProps) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(artwork)}
        className="relative w-full overflow-hidden rounded-2xl border border-zinc-800 bg-[#111111] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
        aria-label={`Open ${artwork.title} in lightbox`}
      >
        <div className={`w-full ${artwork.aspectClass} overflow-hidden bg-[#111111]`}>
          <ResilientImage
            src={artwork.imageSrc}
            alt={`${artwork.title} — ${artwork.medium}`}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Measured scrim revealed gracefully on hover/focus */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-medium tracking-wide">
              {artwork.compareImageSrc ? 'Inspect & Compare' : 'Inspect Full Study'}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {artwork.compareImageSrc && (
          <div className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 text-white text-[11px] font-medium backdrop-blur-sm">
            <Layers className="w-3 h-3" />
            <span>Compare Pair</span>
          </div>
        )}
      </button>

      {/* Clean, zero-pill editorial caption below artwork */}
      <div className="pt-3.5 px-0.5 space-y-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-white leading-snug">
            {artwork.title}
          </h3>
          <span className="text-xs font-mono tabular-nums text-zinc-500 shrink-0">
            {artwork.catalogNo}
          </span>
        </div>

        <p className="text-xs text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span>{artwork.disciplineLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{artwork.craftTime}</span>
          <span aria-hidden="true">·</span>
          <span>{artwork.handle}</span>
        </p>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => onRequestSimilar(artwork)}
            className="text-xs font-semibold text-zinc-200 hover:text-[#E11D48] transition-colors duration-150 inline-flex items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            <span>Commission a similar piece</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

interface ParallaxColumnProps {
  items: Artwork[];
  yOffset: MotionValue<number>;
  staggerClass?: string;
  onSelect: (artwork: Artwork) => void;
  onRequestSimilar: (artwork: Artwork) => void;
}

function ParallaxColumn({
  items,
  yOffset,
  staggerClass = '',
  onSelect,
  onRequestSimilar,
}: ParallaxColumnProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : {y: yOffset}}
      className={`flex flex-col gap-10 md:gap-12 ${staggerClass}`}
    >
      {items.map((item) => (
        <GalleryCard
          key={item.id}
          artwork={item}
          onSelect={onSelect}
          onRequestSimilar={onRequestSimilar}
        />
      ))}
    </motion.div>
  );
}

export function ParallaxGallery({
  artworks,
  activeFilter,
  onFilterChange,
  onSelectArtwork,
  onRequestSimilar,
}: ParallaxGalleryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Distinct scroll velocities per column on desktop (compositor transform only)
  const col1Y = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-38, 38]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const filtered =
    activeFilter === 'all'
      ? artworks
      : artworks.filter((item) => item.discipline === activeFilter);

  const col1 = filtered.filter((_, idx) => idx % 3 === 0);
  const col2 = filtered.filter((_, idx) => idx % 3 === 1);
  const col3 = filtered.filter((_, idx) => idx % 3 === 2);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-800">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-mono text-zinc-400">01. Selected Archive</p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Parallax Studio Gallery
            </h2>
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
              Every work below is hand-drawn, painted, crocheted, or sewn by Letoya. Click any
              piece to inspect studio notes or compare reference boards.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by medium"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#111111] border border-zinc-800 rounded-xl self-start md:self-auto"
          >
            {DISCIPLINE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(filter.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#050505] shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet: Clean Uniform Grid without overlapping vertical offsets */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:hidden">
          {filtered.map((item) => (
            <GalleryCard
              key={item.id}
              artwork={item}
              onSelect={onSelectArtwork}
              onRequestSimilar={onRequestSimilar}
            />
          ))}
        </div>

        {/* Desktop (lg+): Staggered 3-Column Counter-Parallax Grid */}
        <div
          className={`mt-12 hidden lg:grid gap-10 items-start ${
            filtered.length === 1
              ? 'lg:grid-cols-1 max-w-lg'
              : filtered.length === 2
                ? 'lg:grid-cols-2 max-w-4xl'
                : 'lg:grid-cols-3'
          }`}
        >
          {col1.length > 0 && (
            <ParallaxColumn
              items={col1}
              yOffset={col1Y}
              onSelect={onSelectArtwork}
              onRequestSimilar={onRequestSimilar}
            />
          )}
          {col2.length > 0 && (
            <ParallaxColumn
              items={col2}
              yOffset={col2Y}
              staggerClass="lg:pt-14"
              onSelect={onSelectArtwork}
              onRequestSimilar={onRequestSimilar}
            />
          )}
          {col3.length > 0 && (
            <ParallaxColumn
              items={col3}
              yOffset={col3Y}
              staggerClass="lg:pt-6"
              onSelect={onSelectArtwork}
              onRequestSimilar={onRequestSimilar}
            />
          )}
        </div>
      </div>
    </section>
  );
}
