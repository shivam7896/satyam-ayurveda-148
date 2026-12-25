export interface SpineStage {
  id: string;
  stageNumber: string;
  eyebrow: string;
  heading: string;
  italicWord?: string;
  body: string;
  detail: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  bulgeAmount: number;
  irritationAmount: number;
  pathwayProgress: number;
  showLabels: boolean;
  showSilhouette: boolean;
}

export interface IngredientItem {
  id: string;
  name: string;
  latinName: string;
  image: string;
  imageAlt: string;
  summary: string;
  traditionalContext: string;
  scientificNote: string;
  confirmed: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export const SITE_CONFIG = {
  brandName: 'Satyam Ayurveda',
  brandMark: 'SATYAM',
  brandSub: 'Ayurveda',
  tagline: 'Modern Ayurvedic Wellness for Everyday Mobility',
  contactEmail: 'care@satyamayurveda.example',
  locationNote: 'Update with verified registered address',
};

/**
 * Editorial photography URLs.
 * Replace any URL with licensed brand or studio photography when available.
 */
export const MEDIA = {
  heroClinic: '/images/hero-clinic.jpg',
  sciaticaPlate: '/images/sciatica-anatomy.jpg',
  ayurvedicBotanical: '/images/ayurvedic-botanical.jpg',
  productBottle: '/images/product-bottle.jpg',
  ingredients: {
    ashwagandha: '/images/ingredient-ashwagandha.jpg',
    guggulu: '/images/ingredient-guggulu.jpg',
    shallaki: '/images/ingredient-shallaki.jpg',
    nirgundi: '/images/ingredient-nirgundi.jpg',
  },
};

export const SPINE_STAGES: SpineStage[] = [
  {
    id: 'normal-spine',
    stageNumber: '01',
    eyebrow: 'Stage One · Foundation',
    heading: 'Understanding the Foundation.',
    italicWord: 'Foundation.',
    body: 'The lumbar spine supports movement, flexibility, and the everyday demands placed on your lower back.',
    detail: 'Five stacked lumbar vertebrae cushioned by resilient intervertebral discs rest above the sacrum and pelvis.',
    cameraPosition: [2.85, 1.32, 2.55],
    cameraTarget: [0.0, 0.42, 0.0],
    bulgeAmount: 0,
    irritationAmount: 0,
    pathwayProgress: 0,
    showLabels: false,
    showSilhouette: false,
  },
  {
    id: 'disc-bulging',
    stageNumber: '02',
    eyebrow: 'Stage Two · L4–L5 Disc',
    heading: 'When a Disc Begins to Bulge.',
    italicWord: 'Bulge.',
    body: 'Intervertebral discs help cushion the bones of your spine. In some cases, a disc can bulge and contribute to irritation or compression of a nearby nerve.',
    detail: 'Focused lateral view of the lower lumbar segment showing a localized posterolateral disc contour change.',
    cameraPosition: [2.25, 0.88, -0.35],
    cameraTarget: [0.08, 0.65, -0.06],
    bulgeAmount: 1,
    irritationAmount: 0.35,
    pathwayProgress: 0.1,
    showLabels: false,
    showSilhouette: false,
  },
  {
    id: 'nerve-irritation',
    stageNumber: '03',
    eyebrow: 'Stage Three · Nerve Root',
    heading: 'Where Nerve Irritation Begins.',
    italicWord: 'Irritation',
    body: 'When a spinal nerve root becomes irritated or compressed, symptoms may extend beyond the lower back.',
    detail: 'The L5/S1 nerve root exits close to the intervertebral disc. Not all sciatica originates from a disc bulge.',
    cameraPosition: [1.75, 0.68, -1.15],
    cameraTarget: [0.16, 0.56, -0.14],
    bulgeAmount: 1,
    irritationAmount: 1,
    pathwayProgress: 0.24,
    showLabels: false,
    showSilhouette: false,
  },
  {
    id: 'pain-travels',
    stageNumber: '04',
    eyebrow: 'Stage Four · Sciatic Pathway',
    heading: 'Pain That Travels Beyond the Back.',
    italicWord: 'Travels',
    body: 'Sciatica can cause symptoms that radiate from the lower back through the buttock and down the leg, sometimes accompanied by tingling, numbness, or weakness.',
    detail: 'Follow the warm amber pulse along the anatomical course from the lumbar plexus toward the posterior lower leg.',
    cameraPosition: [2.6, -0.45, -4.6],
    cameraTarget: [0.22, -1.02, -0.12],
    bulgeAmount: 0.95,
    irritationAmount: 0.95,
    pathwayProgress: 1,
    showLabels: true,
    showSilhouette: true,
  },
  {
    id: 'complete-view',
    stageNumber: '05',
    eyebrow: 'Stage Five · Full Context',
    heading: 'Understanding the Journey of Sciatica.',
    italicWord: 'Journey',
    body: 'Understanding the anatomy behind the discomfort is an important first step toward making informed healthcare decisions.',
    detail: 'Complete lumbar spine, sacrum, pelvic ring, and bilateral sciatic nerve architecture in calm anatomical balance.',
    cameraPosition: [3.2, 0.12, -5.9],
    cameraTarget: [0.0, -0.58, -0.08],
    bulgeAmount: 0.85,
    irritationAmount: 0.72,
    pathwayProgress: 1,
    showLabels: false,
    showSilhouette: true,
  },
];

/**
 * Editable formulation showcase.
 * Per brand compliance rules, replace entries with the confirmed final product label
 * before live commercial launch.
 */
export const INGREDIENTS_DATA: IngredientItem[] = [
  {
    id: 'ingredient-01',
    name: 'Ashwagandha',
    latinName: 'Withania somnifera',
    image: MEDIA.ingredients.ashwagandha,
    imageAlt: 'Dried botanical root specimens arranged on warm linen stone surface',
    summary: 'Traditionally prepared root botanical associated in classical texts with restorative balance and resilience.',
    traditionalContext: 'Historically categorized as a Rasayana in Ayurvedic literature to support overall vitality and calm Vata imbalance.',
    scientificNote: 'Studied in modern literature primarily for adaptogenic properties and general stress-response pathways; specific product outcomes depend on final confirmed formulation.',
    confirmed: false,
  },
  {
    id: 'ingredient-02',
    name: 'Guggulu',
    latinName: 'Commiphora wightii',
    image: MEDIA.ingredients.guggulu,
    imageAlt: 'Golden natural resin tears in a matte ivory ceramic vessel',
    summary: 'Aromatic oleo-gum resin long valued in traditional Ayurvedic preparations centered on joint and musculoskeletal comfort.',
    traditionalContext: 'Classically processed (Shodhana) before inclusion in classical compound preparations supporting ease of movement.',
    scientificNote: 'Contains guggulsterone fractions researched in preclinical contexts for modulation of normal inflammatory signaling.',
    confirmed: false,
  },
  {
    id: 'ingredient-03',
    name: 'Shallaki',
    latinName: 'Boswellia serrata',
    image: MEDIA.ingredients.shallaki,
    imageAlt: 'Pale amber botanical resin pearls beside a slender green twig on stone',
    summary: 'Sacred resin harvested from the dry hills of India, noted for its warm grounding botanical character.',
    traditionalContext: 'Used traditionally to support joint suppleness and comfortable daily mobility as part of holistic lifestyle care.',
    scientificNote: 'Boswellic acids are actively studied for their role in supporting healthy connective-tissue comfort and inflammatory balance.',
    confirmed: false,
  },
  {
    id: 'ingredient-04',
    name: 'Nirgundi',
    latinName: 'Vitex negundo',
    image: MEDIA.ingredients.nirgundi,
    imageAlt: 'Muted green medicinal leaves resting on warm honed travertine stone',
    summary: 'Aromatic leaf botanical traditionally prepared in calming oils and decoctions for localized comfort rituals.',
    traditionalContext: 'Referenced in classical Ayurvedic compendia for soothing Vata-associated stiffness in the lower back and limbs.',
    scientificNote: 'Rich in flavonoids and essential oils studied for mild botanical soothing properties in topical and traditional preparations.',
    confirmed: false,
  },
];

export const PRODUCT_DATA = {
  id: 'satyam-mobility-formulation',
  name: 'Ayurvedic Mobility Formulation',
  subtitle: 'Classical botanical care designed to accompany a thoughtful daily wellness routine.',
  description:
    'Placeholder product profile prepared for your confirmed packaging, verified ingredient panel, and final commercial pricing. Crafted to reflect a calm, transparent standard of modern Ayurvedic healthcare—free from exaggerated promises.',
  priceDisplay: 'Price upon launch',
  priceNumeric: 0,
  currency: 'INR',
  specs: [
    { label: 'Formulation', value: 'Pending confirmed product label' },
    { label: 'Dosage Form', value: 'Specify capsule, tablet, or oil' },
    { label: 'Package Size', value: 'Specify net quantity / count' },
    { label: 'Directions', value: 'Follow packaging label or practitioner guidance' },
  ] as ProductSpec[],
  disclaimer:
    'Educational wellness presentation. Replace placeholder specifications, verified ingredient quantities, and price with your approved product label before accepting live orders.',
  inStock: true,
};

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Manufacturing Standards',
    description:
      'Committed to documenting verified GMP-aligned production practices once facility certifications are attached to the final release.',
    status: 'Documentation Pending Verification',
  },
  {
    number: '02',
    title: 'AYUSH Licensing',
    description:
      'Applicable state AYUSH manufacturing and product licensing numbers should be displayed clearly alongside every batch label.',
    status: 'Insert Verified License Number',
  },
  {
    number: '03',
    title: 'Batch Quality Control',
    description:
      'Structured slot for verified Certificate of Analysis (CoA) disclosures covering botanical identity, purity, and heavy-metal testing.',
    status: 'Add Third-Party Lab Reports',
  },
  {
    number: '04',
    title: 'Ingredient Sourcing',
    description:
      'Full botanical origin transparency—listing harvest region, plant part used, and extraction standard for every confirmed ingredient.',
    status: 'Sourcing Ledger Ready',
  },
];
