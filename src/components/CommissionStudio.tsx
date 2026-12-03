import {useEffect, useState} from 'react';
import {Check, Copy, Mail, RotateCcw, Send, X} from 'lucide-react';
import {
  Artwork,
  COMMISSION_DISCIPLINES,
  CommissionMediumId,
} from '../data/artworks';
import {ResilientImage} from './ResilientImage';

interface CommissionStudioProps {
  selectedMedium: CommissionMediumId;
  onMediumChange: (medium: CommissionMediumId) => void;
  referencedArtwork: Artwork | null;
  onClearReference: () => void;
}

interface CommissionSubmission {
  referenceCode: string;
  submittedAt: string;
  name: string;
  email: string;
  mediumTitle: string;
  format: string;
  palette: string;
  budget: string;
  targetDate: string;
  vision: string;
  referenceArtworkTitle?: string;
}

const PALETTE_MOODS = [
  {id: 'onyx-amber', label: 'Onyx & Amber', swatch: ['#18181B', '#D97706']},
  {id: 'cobalt-sage', label: 'Cobalt & Sage', swatch: ['#1E3A8A', '#6B8F71']},
  {id: 'monochrome-ink', label: 'Monochrome Ink', swatch: ['#0A0A0A', '#E4E4E7']},
  {id: 'dusk-teal', label: 'Dusk Coral & Teal', swatch: ['#E11D48', '#0D9488']},
  {id: 'custom-palette', label: 'Custom Palette', swatch: ['#F4F4F5', '#71717A']},
];

const BUDGET_RANGES = ['$95 – $160', '$160 – $280', '$280 – $450', '$450+ Bespoke'];

const STORAGE_KEY = 'letoya_commission_requests_v1';

export function CommissionStudio({
  selectedMedium,
  onMediumChange,
  referencedArtwork,
  onClearReference,
}: CommissionStudioProps) {
  const activeSpec =
    COMMISSION_DISCIPLINES.find((d) => d.id === selectedMedium) ?? COMMISSION_DISCIPLINES[0];

  const [format, setFormat] = useState(activeSpec.formats[0]);
  const [palette, setPalette] = useState(PALETTE_MOODS[0].label);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [vision, setVision] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] = useState<CommissionSubmission | null>(null);
  const [savedHistory, setSavedHistory] = useState<CommissionSubmission[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setFormat(activeSpec.formats[0]);
  }, [activeSpec]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CommissionSubmission[];
        if (Array.isArray(parsed)) {
          setSavedHistory(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address so Letoya can reply.';
    }
    if (!vision.trim() || vision.trim().length < 15) {
      nextErrors.vision = 'Please share a brief description of your idea (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `TOYA-${Math.floor(1000 + Math.random() * 9000)}`;
    const entry: CommissionSubmission = {
      referenceCode: code,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      name: name.trim(),
      email: email.trim(),
      mediumTitle: activeSpec.title,
      format,
      palette,
      budget,
      targetDate: targetDate || 'Flexible timeline',
      vision: vision.trim(),
      referenceArtworkTitle: referencedArtwork?.title,
    };

    const nextHistory = [entry, ...savedHistory].slice(0, 5);
    setSavedHistory(nextHistory);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage errors
    }

    setSubmittedRequest(entry);
  };

  const buildBriefText = (req: CommissionSubmission) => {
    const lines = [
      `Commission Request: ${req.referenceCode}`,
      `Client: ${req.name} (${req.email})`,
      `Medium: ${req.mediumTitle}`,
      `Format / Sizing: ${req.format}`,
      `Color Mood: ${req.palette}`,
      `Budget Range: ${req.budget}`,
      `Target Date: ${req.targetDate}`,
      req.referenceArtworkTitle ? `Inspired by: ${req.referenceArtworkTitle}` : '',
      `Vision: ${req.vision}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedRequest) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(submittedRequest));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleResetForm = () => {
    setSubmittedRequest(null);
    setVision('');
    setTargetDate('');
    setErrors({});
  };

  return (
    <section id="commissions" className="py-16 md:py-24 border-t border-zinc-800 bg-[#0B0B0B]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl space-y-2 pb-10">
          <p className="text-xs font-mono text-zinc-400">04. Bespoke Bookings</p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white">
            Book a Personalized Commission
          </h2>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
            Configure your preferred medium, sizing, and color mood below. Letoya reviews every
            request personally and replies within 48 hours with availability and a tailored quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Live Studio Specification Sheet */}
          <aside className="lg:col-span-5 flex flex-col justify-between p-7 md:p-8 rounded-2xl bg-[#121212] text-white border border-zinc-800">
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-mono tracking-wide text-zinc-400">
                <span>Live Commission Brief</span>
                <span className="tabular-nums">{activeSpec.index} / 04</span>
              </div>

              <div>
                <h3 className="font-serif text-3xl font-semibold text-white tracking-[0.01em]">
                  {activeSpec.title}
                </h3>
                <p className="text-sm text-zinc-300 mt-1.5 leading-relaxed">
                  {activeSpec.description}
                </p>
              </div>

              {/* Linked Gallery Reference Preview */}
              {referencedArtwork && (
                <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-zinc-800 flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-zinc-700">
                    <ResilientImage
                      src={referencedArtwork.imageSrc}
                      alt={referencedArtwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-mono text-zinc-400">
                      Inspired by Archive Piece
                    </span>
                    <span className="block text-sm font-medium text-white truncate">
                      {referencedArtwork.title}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearReference}
                    aria-label="Remove referenced artwork"
                    className="p-1.5 text-zinc-400 hover:text-white rounded-md hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Live Spec Table */}
              <dl className="space-y-3 pt-4 border-t border-zinc-800 text-xs">
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/70">
                  <dt className="text-zinc-400">Selected Format</dt>
                  <dd className="text-zinc-100 text-right font-medium">{format}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/70">
                  <dt className="text-zinc-400">Color Mood</dt>
                  <dd className="text-zinc-100 text-right font-medium">{palette}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/70">
                  <dt className="text-zinc-400">Budget Estimate</dt>
                  <dd className="text-zinc-100 text-right font-mono tabular-nums">{budget}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-zinc-800/70">
                  <dt className="text-zinc-400">Studio Turnaround</dt>
                  <dd className="text-zinc-100 text-right font-mono tabular-nums">
                    {activeSpec.turnaround}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <dt className="text-zinc-400">Included</dt>
                  <dd className="text-zinc-200 text-right">{activeSpec.deliverables}</dd>
                </div>
              </dl>
            </div>

            {savedHistory.length > 0 && (
              <div className="mt-8 pt-5 border-t border-zinc-800">
                <p className="text-xs font-mono text-zinc-400 mb-2">
                  Recent Inquiries Saved ({savedHistory.length})
                </p>
                <div className="space-y-1.5">
                  {savedHistory.slice(0, 2).map((item) => (
                    <div
                      key={item.referenceCode}
                      className="flex items-center justify-between text-xs text-zinc-300"
                    >
                      <span className="truncate pr-3">
                        {item.referenceCode} · {item.mediumTitle}
                      </span>
                      <span className="font-mono text-zinc-500 shrink-0 tabular-nums">
                        {item.submittedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Panel: Interactive Booking Form or Confirmation Receipt */}
          <div className="lg:col-span-7 p-7 md:p-9 rounded-2xl bg-[#111111] border border-zinc-800 text-white">
            {submittedRequest ? (
              <div className="h-full flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                    <Check className="w-4 h-4" />
                    <span>Request Logged · {submittedRequest.referenceCode}</span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl font-semibold text-white">
                    Thank you, {submittedRequest.name}.
                  </h3>

                  <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
                    Your bespoke commission brief has been prepared and saved. Letoya reviews new
                    project briefs personally within 48 hours. You can also send a direct email copy
                    below with your brief pre-filled.
                  </p>

                  <div className="p-5 rounded-xl bg-[#0A0A0A] border border-zinc-800 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Medium</span>
                      <span className="font-medium text-white">
                        {submittedRequest.mediumTitle}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Format</span>
                      <span className="font-medium text-white">{submittedRequest.format}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Palette</span>
                      <span className="font-medium text-white">{submittedRequest.palette}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Budget</span>
                      <span className="font-mono text-white tabular-nums">
                        {submittedRequest.budget}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-zinc-800">
                      <span className="block text-xs text-zinc-400 mb-1">Project Notes</span>
                      <p className="text-zinc-200 leading-relaxed">{submittedRequest.vision}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800">
                  <a
                    href={`mailto:hello@studiotoya.art?subject=${encodeURIComponent(
                      `Commission Request ${submittedRequest.referenceCode} — ${submittedRequest.mediumTitle}`,
                    )}&body=${encodeURIComponent(buildBriefText(submittedRequest))}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Brief to Studio</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#0A0A0A] border border-zinc-700 hover:border-white rounded-lg transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{copied ? 'Brief Copied' : 'Copy Summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer ml-auto"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>New Request</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Step 1: Medium Selection */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-200 mb-2.5">
                    1. Choose Your Medium
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {COMMISSION_DISCIPLINES.map((spec) => {
                      const active = spec.id === selectedMedium;
                      return (
                        <button
                          key={spec.id}
                          type="button"
                          onClick={() => onMediumChange(spec.id)}
                          className={`px-4 py-3 text-left rounded-xl border transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-white text-[#050505] border-white'
                              : 'bg-[#0A0A0A] text-zinc-200 border-zinc-800 hover:border-zinc-600'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{spec.title}</span>
                          <span
                            className={`block text-[11px] font-mono tabular-nums mt-0.5 ${
                              active ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            {spec.startingRate} · {spec.turnaround}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Sizing / Format */}
                <div>
                  <label
                    htmlFor="commission-format"
                    className="block text-xs font-semibold text-zinc-200 mb-2"
                  >
                    2. Format &amp; Sizing
                  </label>
                  <select
                    id="commission-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-[#E11D48]"
                  >
                    {activeSpec.formats.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 3: Colorway / Mood */}
                <div>
                  <span className="block text-xs font-semibold text-zinc-200 mb-2">
                    3. Color &amp; Material Mood
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PALETTE_MOODS.map((mood) => {
                      const isSelected = palette === mood.label;
                      return (
                        <button
                          key={mood.id}
                          type="button"
                          onClick={() => setPalette(mood.label)}
                          className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isSelected
                              ? 'bg-white text-[#050505] border-white'
                              : 'bg-[#0A0A0A] text-zinc-300 border-zinc-800 hover:border-zinc-600'
                          }`}
                        >
                          <span className="inline-flex items-center -space-x-1" aria-hidden="true">
                            <span
                              className="w-3 h-3 rounded-full border border-zinc-500/60"
                              style={{backgroundColor: mood.swatch[0]}}
                            />
                            <span
                              className="w-3 h-3 rounded-full border border-zinc-500/60"
                              style={{backgroundColor: mood.swatch[1]}}
                            />
                          </span>
                          <span>{mood.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4: Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="commission-budget"
                      className="block text-xs font-semibold text-zinc-200 mb-2"
                    >
                      4. Estimated Budget
                    </label>
                    <select
                      id="commission-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-[#E11D48]"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="commission-date"
                      className="block text-xs font-semibold text-zinc-200 mb-2"
                    >
                      5. Desired Completion Date (Optional)
                    </label>
                    <input
                      id="commission-date"
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>
                </div>

                {/* Step 5: Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold text-zinc-200 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Nandi Dlamini"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D48]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                        Error: {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-semibold text-zinc-200 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D48]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                        Error: {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Step 6: Vision & Custom Details */}
                <div>
                  <label
                    htmlFor="commission-vision"
                    className="block text-xs font-semibold text-zinc-200 mb-2"
                  >
                    Tell Letoya About Your Piece
                  </label>
                  <textarea
                    id="commission-vision"
                    rows={4}
                    value={vision}
                    onChange={(e) => setVision(e.target.value)}
                    placeholder="Describe the subject, building, character, garment measurements, or colorway you have in mind..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0A0A] border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D48] resize-y"
                  />
                  {errors.vision && (
                    <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                      Error: {errors.vision}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-zinc-400">
                    No upfront payment required until your sketch &amp; quote are approved.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                  >
                    <span>Send Commission Request</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
