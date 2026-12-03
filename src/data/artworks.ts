export type DisciplineId = 'all' | 'ink' | 'painting' | 'textile';

export type CommissionMediumId =
  | 'ink-graphite'
  | 'canvas-painting'
  | 'crochet-apparel'
  | 'quilted-textiles';

export interface Artwork {
  id: string;
  catalogNo: string;
  title: string;
  discipline: Exclude<DisciplineId, 'all'>;
  commissionMedium: CommissionMediumId;
  disciplineLabel: string;
  medium: string;
  dimensions: string;
  craftTime: string;
  year: string;
  handle: string;
  aspectClass: string;
  parallaxSpeed: number;
  imageSrc: string;
  compareImageSrc?: string;
  compareLabels?: {
    primary: string;
    secondary: string;
  };
  story: string;
  commissionPrompt: string;
  featuredInHero?: boolean;
}

export interface CommissionDisciplineSpec {
  id: CommissionMediumId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  turnaround: string;
  startingRate: string;
  formats: string[];
  deliverables: string;
}

export const ARTWORKS: Artwork[] = [
  {
    id: 'moses-mabhida-ink',
    catalogNo: 'LT-01',
    title: "Durban's Moses Mabhida Stadium",
    discipline: 'ink',
    commissionMedium: 'ink-graphite',
    disciplineLabel: 'Ink & Graphite',
    medium: 'Black fineliner pen on A4 archival paper',
    dimensions: '210 × 297 mm (A4)',
    craftTime: '6 hrs',
    year: '2025',
    handle: '@xoletoya',
    aspectClass: 'aspect-[4/3]',
    parallaxSpeed: -28,
    imageSrc:
      '/assets/aistudio/Durbans_Moses_Mabhida_StadiumBlack_pen_on_A4Follow__xoletoya_for_more_durbancity__pendrawings__37320ce5.heic',
    story:
      'An architectural ink study capturing the sweeping arch and tensioned canopy of Durban’s iconic Moses Mabhida Stadium. Executed entirely in black pen with dense cross-hatched foliage and structural linework.',
    commissionPrompt:
      'Architectural landmark or meaningful city view in fine black ink on archival A4 or A3 paper.',
    featuredInHero: true,
  },
  {
    id: 'mirror-selfie-graphite',
    catalogNo: 'LT-02',
    title: 'Starburst Mirror Study',
    discipline: 'ink',
    commissionMedium: 'ink-graphite',
    disciplineLabel: 'Ink & Graphite',
    medium: 'Graphite pencil on cold-press sketch paper',
    dimensions: '240 × 240 mm',
    craftTime: '3.5 hrs',
    year: '2025',
    handle: '@xoletoya',
    aspectClass: 'aspect-square',
    parallaxSpeed: 34,
    imageSrc:
      '/assets/aistudio/_____Just_a_lil_graphic_drawing_I_did_last_night___I_just_want_to_give__helios__moon_credit_fo_e556f94c.webp',
    story:
      'A candid late-night graphite character portrait blending expressive shading, stylized proportions, and playful hand-drawn starburst motifs around a mirror-selfie pose.',
    commissionPrompt:
      'Stylized graphite portrait or custom character sketch from your favorite photograph.',
  },
  {
    id: 'raven-dusk-acrylic',
    catalogNo: 'LT-03',
    title: 'Raven & Teal Coupe at Dusk',
    discipline: 'painting',
    commissionMedium: 'canvas-painting',
    disciplineLabel: 'Canvas Painting',
    medium: 'Acrylic & ink outline on stretched cotton canvas',
    dimensions: '305 × 305 mm',
    craftTime: '4 hrs (1 hr sketch · 3 hrs paint)',
    year: '2025',
    handle: '@xoletoya',
    aspectClass: 'aspect-square',
    parallaxSpeed: -22,
    imageSrc:
      '/assets/aistudio/This_painting_took_me_about_4__hrs_to_complete-_1hr_for_the_sketch__3__for_the_painting_and_one_fe58d932.webp',
    story:
      'Painted over four focused studio hours—one hour mapping the composition in pencil followed by three hours layering warm sunset washes, crisp cartoon ink contours, and saturated teal highlights.',
    commissionPrompt:
      'Custom pop-culture character painting or stylized personal scene on stretched canvas.',
    featuredInHero: true,
  },
  {
    id: 'flare-cardigan-recreation',
    catalogNo: 'LT-04',
    title: 'Cropped Flare-Sleeved Cardigan',
    discipline: 'textile',
    commissionMedium: 'crochet-apparel',
    disciplineLabel: 'Textile & Crochet',
    medium: 'Hand-crocheted granny squares · Onyx & Amber yarn',
    dimensions: 'Made-to-measure cropped fit',
    craftTime: '28 hrs',
    year: '2025',
    handle: '@thestudiotoya',
    aspectClass: 'aspect-square',
    parallaxSpeed: 26,
    imageSrc:
      '/assets/aistudio/Everything_you_needa_know_about_THE_Cropped_Flare-sleeved_cardigan___Order_yours_now_DM_me._Sh__1__a6cf7c2a.webp',
    compareImageSrc:
      '/assets/aistudio/Everything_you_needa_know_about_THE_Cropped_Flare-sleeved_cardigan___Order_yours_now_DM_me._Sh_b7129cd1.webp',
    compareLabels: {
      primary: "Letoya's Recreation",
      secondary: 'Silhouette Inspiration',
    },
    story:
      'Constructed motif by motif from hand-crocheted granny squares and joined with dramatic bell-flare cuffs. Toggle inside the viewer to compare the silhouette inspiration board directly against Letoya’s finished garment.',
    commissionPrompt:
      'Bespoke crochet cropped flare cardigan crafted in your preferred yarn colorway and measurements.',
    featuredInHero: true,
  },
  {
    id: 'geometric-blue-quilt',
    catalogNo: 'LT-05',
    title: 'Cobalt & Sage Patchwork Quilt',
    discipline: 'textile',
    commissionMedium: 'quilted-textiles',
    disciplineLabel: 'Textile & Crochet',
    medium: 'Hand-pieced cotton & geometric half-square triangles',
    dimensions: '1520 × 2030 mm (Throw)',
    craftTime: '42 hrs',
    year: '2025',
    handle: '@thestudiotoya',
    aspectClass: 'aspect-square',
    parallaxSpeed: -32,
    imageSrc: '/assets/aistudio/Aaanndd_thats_a_wrap__66b19afc.heic',
    story:
      'Letoya’s largest sewing project to date—scores of crisp diagonal half-square triangles arranged in shifting oceanic blues, muted sage, and heritage floral cotton prints, finished with a bound edge.',
    commissionPrompt:
      'Custom heirloom patchwork quilt tailored to your bedroom palette or meaningful fabric keepsakes.',
  },
  {
    id: 'cardigan-pattern-study',
    catalogNo: 'LT-06',
    title: 'Granny Square Silhouette Study',
    discipline: 'textile',
    commissionMedium: 'crochet-apparel',
    disciplineLabel: 'Textile & Crochet',
    medium: 'Reference curation & stitch-mapping study',
    dimensions: 'Studio Lookbook Reference',
    craftTime: 'Pattern Planning',
    year: '2025',
    handle: '@thestudiotoya',
    aspectClass: 'aspect-square',
    parallaxSpeed: 20,
    imageSrc:
      '/assets/aistudio/Everything_you_needa_know_about_THE_Cropped_Flare-sleeved_cardigan___Order_yours_now_DM_me._Sh_b7129cd1.webp',
    compareImageSrc:
      '/assets/aistudio/Everything_you_needa_know_about_THE_Cropped_Flare-sleeved_cardigan___Order_yours_now_DM_me._Sh__1__a6cf7c2a.webp',
    compareLabels: {
      primary: 'Reference Study',
      secondary: 'Finished Piece',
    },
    story:
      'Part of Letoya’s transparent creative workflow—translating client inspiration boards into custom stitch tension, cropped proportions, and tailored sleeve drape before yarn ever hits the hook.',
    commissionPrompt:
      'Share an outfit reference or moodboard and Letoya will translate it into a custom crocheted piece.',
  },
];

export const DISCIPLINE_FILTERS: {id: DisciplineId; label: string}[] = [
  {id: 'all', label: 'All Works'},
  {id: 'ink', label: 'Ink & Graphite'},
  {id: 'painting', label: 'Canvas Painting'},
  {id: 'textile', label: 'Textile & Crochet'},
];

export const COMMISSION_DISCIPLINES: CommissionDisciplineSpec[] = [
  {
    id: 'ink-graphite',
    index: '01',
    title: 'Ink & Graphite Studies',
    subtitle: 'Architectural linework & expressive portraits',
    description:
      'Fine black pen drawings of beloved landmarks, homes, and cityscapes alongside expressive graphite character portraits drawn directly from your reference photos.',
    turnaround: '7–14 days',
    startingRate: 'From $95',
    formats: ['A4 Archival (210×297 mm)', 'A3 Archival (297×420 mm)', 'Square 240×240 mm Study'],
    deliverables: 'Signed original paper work + protective archival sleeve',
  },
  {
    id: 'canvas-painting',
    index: '02',
    title: 'Acrylic Canvas Paintings',
    subtitle: 'Bold character scenes & vivid color stories',
    description:
      'Hand-sketched and painted on stretched cotton canvas with saturated washes, crisp linework, and custom backgrounds tailored to your story or favorite fandom.',
    turnaround: '2–3 weeks',
    startingRate: 'From $160',
    formats: ['12×12 in Stretched Canvas', '16×20 in Gallery Canvas', '18×24 in Statement Canvas'],
    deliverables: 'Varnished original canvas ready to hang',
  },
  {
    id: 'crochet-apparel',
    index: '03',
    title: 'Custom Crochet Apparel',
    subtitle: 'Made-to-measure flare cardigans & statement knits',
    description:
      'Signature cropped granny-square cardigans with dramatic flare sleeves, crocheted stitch-by-stitch to your exact measurements and custom two-tone or multi-hue palette.',
    turnaround: '3–4 weeks',
    startingRate: 'From $190',
    formats: ['Cropped Flare Cardigan (XS–S)', 'Cropped Flare Cardigan (M–L)', 'Custom Tailored Fit (XL+)'],
    deliverables: 'Bespoke garment + yarn care guide',
  },
  {
    id: 'quilted-textiles',
    index: '04',
    title: 'Bespoke Quilts & Sewing',
    subtitle: 'Geometric patchwork throws & heirloom textiles',
    description:
      'Hand-pieced cotton quilts designed with geometric triangle rhythms, curated textile prints, and durable binding built to live in your space for decades.',
    turnaround: '4–6 weeks',
    startingRate: 'From $320',
    formats: ['Lap Throw (50×65 in)', 'Twin / Studio Quilt (68×86 in)', 'Queen Heirloom Quilt (88×92 in)'],
    deliverables: 'Pre-washed finished quilt + custom woven studio label',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief & Reference',
    detail:
      'Share your chosen medium, color mood, measurements or photo references through the commission studio form.',
  },
  {
    step: '02',
    title: 'Sketch & Palette Proof',
    detail:
      'Within 48 hours, Letoya responds with a tailored quote, yarn or pigment swatches, and a preliminary composition layout.',
  },
  {
    step: '03',
    title: 'Studio Execution',
    detail:
      'Your piece is drawn, painted, crocheted, or sewn by hand with milestone progress photos sent straight to your inbox.',
  },
  {
    step: '04',
    title: 'Finishes & Dispatch',
    detail:
      'Signed, archivally wrapped or garment-steamed, and shipped with tracked courier delivery worldwide.',
  },
];
