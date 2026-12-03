import {useRef, useState} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {Artwork} from '../data/artworks';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  featuredWorks: Artwork[];
  onSelectArtwork: (artwork: Artwork) => void;
  onStartCommission: () => void;
}

const STUDIO_METRICS = [
  {value: '04', label: 'Studio Mediums', detail: 'Pen · Graphite · Acrylic · Textiles'},
  {value: '100%', label: 'Hand-Executed', detail: 'One-of-one original works'},
  {value: '2–4 Wks', label: 'Commission Window', detail: 'Milestone updates included'},
  {value: 'Worldwide', label: 'Tracked Dispatch', detail: 'From Durban to your door'},
];

export function HeroSection({
  featuredWorks,
  onSelectArtwork,
  onStartCommission,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  const primaryParallaxY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const secondaryParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {stiffness: 140, damping: 20});
  const smoothY = useSpring(pointerY, {stiffness: 140, damping: 20});

  const cardShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const cardShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const insetShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const insetShiftY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const activeWork = featuredWorks[activeIndex] ?? featuredWorks[0];
  const secondaryWork = featuredWorks[(activeIndex + 1) % featuredWorks.length] ?? featuredWorks[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section id="top" className="pt-10 md:pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <h1
                className="font-serif font-semibold tracking-tight text-white leading-[1.03]"
                style={{fontSize: 'clamp(2.75rem, 4.8vw, 4.35rem)'}}
              >
                Ink, Canvas &amp; Thread, Crafted by Hand.
              </h1>

              <p className="text-base md:text-lg text-zinc-300 leading-relaxed max-w-[54ch]">
                Letoya moves fluidly between architectural fineliner studies, expressive acrylic
                canvases, bespoke crocheted garments, and heirloom geometric quilts. Explore the
                archive or commission an original piece made solely for you.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onStartCommission}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  <span>Commission a Piece</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Featured Selector Strip */}
            <div className="mt-10 pt-6 border-t border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-zinc-400">Featured Studio Focus</span>
                <span className="text-xs font-mono tabular-nums text-zinc-400">
                  0{activeIndex + 1} / 0{featuredWorks.length}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {featuredWorks.map((work, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={work.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#050505] border-white'
                          : 'bg-[#0E0E0E] text-zinc-300 border-zinc-800 hover:border-zinc-600'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-mono tabular-nums ${
                          isActive ? 'text-zinc-600' : 'text-zinc-500'
                        }`}
                      >
                        {work.catalogNo}
                      </span>
                      <span className="block text-xs font-medium truncate mt-0.5">
                        {work.disciplineLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Multi-Plane Parallax Showcase Stage */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-6 relative min-h-[420px] lg:min-h-[540px] flex items-center justify-center"
          >
            {/* Primary Artwork Plane */}
            <motion.button
              type="button"
              onClick={() => onSelectArtwork(activeWork)}
              style={
                prefersReducedMotion
                  ? undefined
                  : {x: cardShiftX, y: primaryParallaxY, translateY: cardShiftY}
              }
              className="group relative w-full h-full min-h-[420px] lg:h-full rounded-2xl overflow-hidden border border-zinc-800 bg-[#0E0E0E] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              aria-label={`Inspect ${activeWork.title}`}
            >
              <ResilientImage
                src={activeWork.imageSrc}
                alt={`${activeWork.title} — ${activeWork.medium}`}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                <p className="text-xs font-mono text-zinc-200">
                  {activeWork.catalogNo} · {activeWork.disciplineLabel} · {activeWork.craftTime}
                </p>
                <div className="flex items-end justify-between gap-4 mt-1.5">
                  <h2 className="font-serif text-2xl md:text-3xl font-semibold leading-tight">
                    {activeWork.title}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-white shrink-0 border-b border-white/60 pb-0.5">
                    Inspect
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.button>

            {/* Secondary Floating Depth Plane (Desktop) */}
            <motion.button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % featuredWorks.length)}
              style={
                prefersReducedMotion
                  ? undefined
                  : {x: insetShiftX, y: secondaryParallaxY, translateY: insetShiftY}
              }
              aria-label={`Switch to ${secondaryWork.title}`}
              className="hidden xl:block absolute -left-8 -bottom-6 w-40 h-40 rounded-xl overflow-hidden border border-zinc-700 bg-[#0E0E0E] shadow-2xl cursor-pointer hover:border-[#E11D48] transition-colors duration-200"
            >
              <ResilientImage
                src={secondaryWork.imageSrc}
                alt={secondaryWork.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 px-2.5 py-2 bg-gradient-to-t from-black/85 to-transparent text-white text-left">
                <span className="block text-[10px] font-mono text-zinc-200">Next Frame</span>
                <span className="block text-xs font-medium truncate">{secondaryWork.title}</span>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Strip Below Split */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 rounded-xl overflow-hidden">
          {STUDIO_METRICS.map((item) => (
            <div key={item.label} className="bg-[#0A0A0A] px-5 py-5 md:px-6 md:py-6">
              <div className="font-serif text-2xl md:text-3xl font-semibold text-white tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-zinc-100 mt-1">{item.label}</div>
              <div className="text-xs text-zinc-400 mt-0.5">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="mt-12 border-y border-zinc-800 bg-[#0D0D0D] py-3 overflow-hidden"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 pr-8 text-xs font-mono tracking-wider text-zinc-400"
            >
              <span>Selected Works</span>
              <span>·</span>
              <span>Architectural Fineliner</span>
              <span>·</span>
              <span>Graphite Portraits</span>
              <span>·</span>
              <span>Acrylic Canvas</span>
              <span>·</span>
              <span>Cropped Flare Crochet</span>
              <span>·</span>
              <span>Geometric Patchwork Quilts</span>
              <span>·</span>
              <span>Bespoke Commissions Open</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
