import {ArrowUpRight} from 'lucide-react';
import {
  COMMISSION_DISCIPLINES,
  CommissionMediumId,
  PROCESS_STEPS,
} from '../data/artworks';

interface DisciplinesAndProcessProps {
  onSelectDisciplineForCommission: (mediumId: CommissionMediumId) => void;
}

export function DisciplinesAndProcess({
  onSelectDisciplineForCommission,
}: DisciplinesAndProcessProps) {
  return (
    <>
      {/* 02. Multidisciplinary Practice */}
      <section id="disciplines" className="py-16 md:py-24 border-t border-zinc-800 bg-[#0B0B0B]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-800">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-mono text-zinc-400">02. Studio Practice</p>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white">
                Custom Work Across Four Mediums
              </h2>
            </div>
            <p className="text-sm md:text-base text-zinc-300 max-w-md leading-relaxed">
              Every commission starts from your story—whether a landmark rendered in fine ink, a
              portrait on canvas, or a hand-crocheted garment fitted to you.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMMISSION_DISCIPLINES.map((spec) => (
              <div
                key={spec.id}
                className="flex flex-col justify-between p-7 md:p-8 rounded-2xl bg-[#121212] border border-zinc-800 hover:border-zinc-600 transition-colors duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="tabular-nums">{spec.index}</span>
                    <span className="tabular-nums">
                      {spec.turnaround} · {spec.startingRate}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white">
                      {spec.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-400 mt-1">{spec.subtitle}</p>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">{spec.description}</p>
                </div>

                <div className="mt-8 pt-5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-zinc-400">{spec.deliverables}</span>
                  <button
                    type="button"
                    onClick={() => onSelectDisciplineForCommission(spec.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#E11D48] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Start {spec.title.split(' ')[0]} Brief</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Commission Workflow */}
      <section id="process" className="py-16 md:py-24 border-t border-zinc-800 bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-xl space-y-2 pb-10">
            <p className="text-xs font-mono text-zinc-400">03. Studio Workflow</p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white">
              From Brief to Finished Piece
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 rounded-2xl overflow-hidden">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="bg-[#0A0A0A] p-7 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#E11D48] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-white mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed mt-3">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
