export type MainCategory = 'Furniture' | 'Mattresses' | 'Power Tools';

export type CatalogueTab =
  | 'All Products'
  | 'Furniture'
  | 'Mattresses'
  | 'Power Tools'
  | 'Living Room Sets'
  | 'Bedroom Sets'
  | 'Dining Sets'
  | 'Individual Furniture';

export type PowerToolSubCategory =
  | 'All Tools'
  | 'Drilling & Fastening'
  | 'Cutting Tools'
  | 'Sanding & Finishing'
  | 'Woodworking Tools'
  | 'Cordless Tools'
  | 'Workshop Accessories';

export interface Product {
  id: string;
  name: string;
  sinhalaSubtitle?: string;
  mainCategory: MainCategory;
  subCategory: CatalogueTab;
  powerToolCategory?: PowerToolSubCategory;
  collection?: string;
  price: number; // Sri Lankan Rupees (LKR) — Demo pricing
  isDemoPrice: true;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  woodOrMaterial: string;
  finishOptions?: string[];
  dimensions: string;
  specs: { label: string; value: string }[];
  badge?: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  sinhala: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  image: string;
  categoryLabel: string;
  ctaLink: string;
}

export interface SpaceItem {
  id: string;
  name: string;
  sinhala: string;
  tagline: string;
  description: string;
  image: string;
  catalogueFilter: CatalogueTab;
  itemCount: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  subtitle: string;
  atmosphere: string;
  description: string;
  timber: string;
  image: string;
  accentImage: string;
}

export interface RoomPackage {
  id: string;
  name: string;
  category:
    | 'Complete Bedroom Packages'
    | 'Complete Living Room Packages'
    | 'Complete Dining Room Packages'
    | 'Newly Married Couple Packages'
    | 'Complete House Furniture Packages'
    | 'Luxury Villa & Hotel Packages'
    | 'Custom Interior Packages';
  tagline: string;
  priceLabel: string; // Demo pricing or Custom Quote
  isDemoPrice?: boolean;
  image: string;
  description: string;
  includes: string[];
  recommendedTimber: string[];
  leadTime: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  location: string;
  category:
    | 'Living Rooms'
    | 'Bedrooms'
    | 'Dining Rooms'
    | 'Custom Interiors'
    | 'Heritage Furniture'
    | 'Hotels & Villas';
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  framed?: boolean;
  description: string;
  materials: string;
}

export const formatLKR = (amount: number): string =>
  `Rs. ${amount.toLocaleString('en-LK')}`;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'living',
    eyebrow: 'Sri Lankan Heritage & Contemporary Luxury',
    sinhala: 'ගෘහයකට අලංකාරය',
    titleLine1: 'THE ART OF',
    titleLine2: 'LIVING BEAUTIFULLY.',
    subtitle: 'Timeless Sri Lankan craftsmanship, designed for the way you live.',
    image: '/images/hero-living.jpg',
    categoryLabel: '01 — Luxury Living Room Furniture',
    ctaLink: '/catalogue?tab=Living+Room+Sets',
  },
  {
    id: 'bedroom',
    eyebrow: 'Hand-Carved Mahogany Sanctuaries',
    sinhala: 'අපේ උරුමය. අපේ නිර්මාණය.',
    titleLine1: 'REST WITHIN',
    titleLine2: 'TIMELESS HERITAGE.',
    subtitle: 'Complete bedroom suites sculpted from seasoned Sri Lankan hardwoods.',
    image: '/images/hero-bedroom.jpg',
    categoryLabel: '02 — Complete Bedroom Collection',
    ctaLink: '/catalogue?tab=Bedroom+Sets',
  },
  {
    id: 'interiors',
    eyebrow: 'Architectural Woodwork & Bespoke Spaces',
    sinhala: 'කලාත්මක නිවහනක සුන්දරත්වය',
    titleLine1: 'ARCHITECTURE',
    titleLine2: 'CARVED IN TIMBER.',
    subtitle: 'Custom wall paneling, carved doors, staircases and curated villa interiors.',
    image: '/images/hero-interior.jpg',
    categoryLabel: '03 — Custom Wooden Interiors',
    ctaLink: '/packages',
  },
];

export const MAIN_CATEGORIES = [
  {
    id: 'furniture',
    title: 'Furniture',
    sinhala: 'ගෘහ භාණ්ඩ',
    description:
      'Luxury wooden furniture, complete room sets, sofas, beds, dining tables and bespoke heirloom pieces.',
    image: '/images/hero-living.jpg',
    link: '/catalogue?tab=Furniture',
    count: '9 Curated Pieces & Sets',
  },
  {
    id: 'mattresses',
    title: 'Mattresses',
    sinhala: 'සුවපහසු මෙට්ට',
    description:
      'Orthopedic support, breathable luxury memory foam, pocket springs and tailored bedroom essentials.',
    image: '/images/cat-mattress.jpg',
    link: '/catalogue?tab=Mattresses',
    count: '3 Signature Sleep Systems',
  },
  {
    id: 'power-tools',
    title: 'Power Tools',
    sinhala: 'වඩු කර්මාන්ත උපකරණ',
    description:
      'Precision cordless drills, wood sanders, circular saws, routers and fine workshop instruments.',
    image: '/images/cat-powertools.jpg',
    link: '/catalogue?tab=Power+Tools',
    count: '5 Professional Instruments',
  },
];

export const SPACES: SpaceItem[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    sinhala: 'විසිත්ත කාමරය',
    tagline: 'Composed around conversation and warm timber',
    description:
      'Low-profile upholstered sofas framed in seasoned mahogany, sculptural coffee tables, and slatted consoles inspired by classic Sri Lankan walawwa living halls.',
    image: '/images/hero-living.jpg',
    catalogueFilter: 'Living Room Sets',
    itemCount: 'Living Suites & Lounge Pieces',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    sinhala: 'නිදන කාමරය',
    tagline: 'Quiet sanctuaries of hand-carved hardwood',
    description:
      'From Kandyan floral-carved king beds to serene wardrobes and dressing tables, crafted for restful nights and generational longevity.',
    image: '/images/hero-bedroom.jpg',
    catalogueFilter: 'Bedroom Sets',
    itemCount: 'Suites, Beds & Wardrobes',
  },
  {
    id: 'dining-room',
    name: 'Dining Room',
    sinhala: 'කෑම කාමරය',
    tagline: 'Generous solid teak tables made for gathering',
    description:
      'Architecturally proportioned eight-seater teak tables paired with ergonomically curved dining chairs and bespoke sideboards.',
    image: '/images/space-dining.jpg',
    catalogueFilter: 'Dining Sets',
    itemCount: 'Dining Tables & Chairs',
  },
  {
    id: 'home-office',
    name: 'Home Office',
    sinhala: 'කාර්යාල අවකාශය',
    tagline: 'Focused elegance in solid mahogany and brass',
    description:
      'Executive writing desks, bespoke timber library shelving and tailored leather-and-teak seating designed for quiet contemplation.',
    image: '/images/space-office.jpg',
    catalogueFilter: 'Individual Furniture',
    itemCount: 'Desks & Study Libraries',
  },
  {
    id: 'outdoor',
    name: 'Outdoor Furniture',
    sinhala: 'එළිමහන් අවකාශය',
    tagline: 'Weather-seasoned teak for tropical verandahs',
    description:
      'Naturally oiled plantation teak lounge sets and slatted verandah tables built to weather gracefully through sun and monsoon.',
    image: '/images/space-outdoor.jpg',
    catalogueFilter: 'Furniture',
    itemCount: 'Verandah & Garden Teak',
  },
  {
    id: 'storage',
    name: 'Cabinets & Storage',
    sinhala: 'කැබිනට් සහ ගබඩා',
    tagline: 'Fluted joinery and refined architectural rhythm',
    description:
      'Hand-finished mahogany sideboards, credenzas, media consoles and custom wardrobes with soft-close brass hardware.',
    image: '/images/space-storage.jpg',
    catalogueFilter: 'Individual Furniture',
    itemCount: 'Credenzas & Consoles',
  },
  {
    id: 'interior-decor',
    name: 'Interior Décor',
    sinhala: 'අභ්‍යන්තර අලංකරණය',
    tagline: 'Carved wooden partitions, paneling & accents',
    description:
      'Architectural timber screens, Embekke-inspired decorative panels, custom doors and sculptural accents that anchor an entire residence.',
    image: '/images/interior-custom.jpg',
    catalogueFilter: 'Furniture',
    itemCount: 'Bespoke Timber Accents',
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'kandyan-heritage',
    name: 'The Kandyan Heritage Collection',
    subtitle: 'Embekke Relief & Royal Timber Joinery',
    atmosphere: 'Carved headboards, curved chair backs, liyawela vine motifs & deep mahogany.',
    description:
      'Drawing quietly from centuries-old Kandyan woodcarving traditions, each piece balances delicate hand-chiseled floral details with restrained contemporary proportions.',
    timber: 'Kiln-Seasoned Sri Lankan Mahogany',
    image: '/images/hero-bedroom.jpg',
    accentImage: '/images/craft-detail.jpg',
  },
  {
    id: 'modern-ceylon',
    name: 'The Modern Ceylon Collection',
    subtitle: 'Tropical Modernism & Woven Cane',
    atmosphere: 'Clean architectural silhouettes, natural teak grain & sunlit ivory upholstery.',
    description:
      'Inspired by Sri Lanka’s architectural legacy of open courtyards and natural light, pairing slender solid teak frames with hand-woven cane and breathable linen.',
    timber: 'Plantation Grade-A Teak & Cane',
    image: '/images/space-dining.jpg',
    accentImage: '/images/product-accent-chair.jpg',
  },
  {
    id: 'mahogany-signature',
    name: 'The Mahogany Signature Collection',
    subtitle: 'Sculptural Living & Dining Statements',
    atmosphere: 'Rich reddish-brown timber depth, satin oil finishes & antique brass pulls.',
    description:
      'Crafted for formal living halls, executive studies and grand dining rooms where timber grain takes center stage.',
    timber: 'Hand-Selected Solid Mahogany',
    image: '/images/space-storage.jpg',
    accentImage: '/images/space-office.jpg',
  },
  {
    id: 'contemporary-living',
    name: 'The Contemporary Living Collection',
    subtitle: 'Understated Warmth for Modern Homes',
    atmosphere: 'Plush linen seating, fluted wooden consoles & serene verandah living.',
    description:
      'Designed for contemporary Colombo residences, boutique villas and penthouses seeking effortless comfort rooted in natural Sri Lankan craft.',
    timber: 'Burma-Tone Teak & Natural Linen',
    image: '/images/hero-living.jpg',
    accentImage: '/images/product-console.jpg',
  },
];

export const PRODUCTS: Product[] = [
  // FURNITURE
  {
    id: 'kandyan-heritage-bedroom-set',
    name: 'Kandyan Heritage Bedroom Set',
    sinhalaSubtitle: 'උඩරට උරුම නිදන කාමර කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Bedroom Sets',
    collection: 'The Kandyan Heritage Collection',
    price: 485000,
    isDemoPrice: true,
    image: '/images/hero-bedroom.jpg',
    gallery: ['/images/hero-bedroom.jpg', '/images/craft-detail.jpg', '/images/craft-grain.jpg'],
    shortDescription:
      'Complete master bedroom suite featuring a hand-carved mahogany king bed, twin bedside tables, wardrobe and dressing table.',
    description:
      'Sculpted by master artisans from kiln-seasoned solid mahogany, the Kandyan Heritage Bedroom Set features a delicate liyawela relief headboard, mortise-and-tenon joinery and hand-rubbed satin natural oil finish.',
    woodOrMaterial: 'Solid Seasoned Mahogany',
    finishOptions: ['Deep Heritage Mahogany', 'Warm Satin Teak', 'Natural Oil Finish'],
    dimensions: 'King Bed: 215 × 195 × 132 cm (Full 5-Piece Suite)',
    specs: [
      { label: 'Timber', value: 'Kiln-Dried Solid Mahogany' },
      { label: 'Joinery', value: 'Traditional Mortise & Tenon' },
      { label: 'Includes', value: 'King Bed, 2 Bedside Tables, Wardrobe, Dresser' },
      { label: 'Carving', value: 'Hand-Chiseled Liyapatha Relief' },
    ],
    badge: 'Signature Suite',
  },
  {
    id: 'royal-mahogany-living-set',
    name: 'Royal Mahogany Living Room Set',
    sinhalaSubtitle: 'මහෝගනී විසිත්ත කාමර කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Living Room Sets',
    collection: 'The Mahogany Signature Collection',
    price: 625000,
    isDemoPrice: true,
    image: '/images/hero-living.jpg',
    gallery: ['/images/hero-living.jpg', '/images/product-accent-chair.jpg', '/images/craft-grain.jpg'],
    shortDescription:
      'Grand 3+2+1 solid mahogany living room ensemble upholstered in breathable warm-ivory linen with carved timber coffee table.',
    description:
      'Designed for generous Sri Lankan living rooms, this signature living suite pairs deep architectural cushions with hand-finished solid mahogany framing and a matching sculptural center table.',
    woodOrMaterial: 'Solid Mahogany & Belgian-Weave Linen',
    finishOptions: ['Deep Heritage Mahogany', 'Antique Walnut Tone'],
    dimensions: '3-Seater: 228 × 94 × 82 cm | 2-Seater: 168 × 94 cm',
    specs: [
      { label: 'Frame', value: 'Seasoned Solid Mahogany' },
      { label: 'Upholstery', value: 'Warm Ivory Performance Linen' },
      { label: 'Includes', value: '3-Seater, 2-Seater, Accent Chair, Coffee Table' },
      { label: 'Cushioning', value: 'High-Resilience Multi-Density Foam' },
    ],
    badge: 'Heritage Living',
  },
  {
    id: 'contemporary-teak-dining-set',
    name: 'Contemporary Teak Dining Set',
    sinhalaSubtitle: 'තේක්ක කෑම මේස කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Dining Sets',
    collection: 'The Modern Ceylon Collection',
    price: 385000,
    isDemoPrice: true,
    image: '/images/space-dining.jpg',
    gallery: ['/images/space-dining.jpg', '/images/craft-grain.jpg'],
    shortDescription:
      'Eight-seater solid teak dining table with sculpted beveled edges and eight ergonomically curved timber dining chairs.',
    description:
      'Crafted from wide-plank seasoned teak, the Contemporary Teak Dining Set celebrates clean tropical modernist proportions. Each chair features a steam-bent backrest and tailored cream linen seat.',
    woodOrMaterial: 'Grade-A Seasoned Teak',
    finishOptions: ['Natural Satin Teak', 'Warm Honey Teak', 'Smoked Teak'],
    dimensions: 'Table: 240 × 105 × 76 cm (8-Seater)',
    specs: [
      { label: 'Timber', value: 'Solid Plantation Teak' },
      { label: 'Seating Capacity', value: '8 Guests' },
      { label: 'Tabletop', value: '38mm Solid Beveled Plank' },
      { label: 'Finish', value: 'Matte Water-Resistant Natural Oil' },
    ],
    badge: 'Modern Ceylon',
  },
  {
    id: 'hand-carved-king-bed',
    name: 'Hand-Carved King Size Bed',
    sinhalaSubtitle: 'කැටයම් කළ කිංග් ඇඳ',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Kandyan Heritage Collection',
    price: 285000,
    isDemoPrice: true,
    image: '/images/hero-bedroom.jpg',
    gallery: ['/images/hero-bedroom.jpg', '/images/craft-hands.jpg', '/images/craft-detail.jpg'],
    shortDescription:
      'Statement solid mahogany king bed featuring an intricate hand-carved Kandyan floral headboard and solid slat platform.',
    description:
      'Each headboard requires weeks of dedicated hand carving by experienced Sri Lankan woodworkers, translating Embekke-inspired vine and lotus geometry into an heirloom centerpiece.',
    woodOrMaterial: 'Solid Seasoned Mahogany',
    finishOptions: ['Deep Heritage Mahogany', 'Antique Wood Brown'],
    dimensions: '215 × 195 × 135 cm (Fits 72" × 78" King Mattress)',
    specs: [
      { label: 'Timber', value: '100% Solid Seasoned Mahogany' },
      { label: 'Headboard', value: 'Hand-Carved Floral Relief' },
      { label: 'Support', value: 'Heavy-Duty Hardwood Slats' },
      { label: 'Assembly', value: 'White-Glove Installation' },
    ],
  },
  {
    id: 'solid-wood-tv-console',
    name: 'Solid Wood TV Console',
    sinhalaSubtitle: 'තේක්ක මාධ්‍ය කොන්සෝලය',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Contemporary Living Collection',
    price: 145000,
    isDemoPrice: true,
    image: '/images/product-console.jpg',
    gallery: ['/images/product-console.jpg', '/images/hero-living.jpg'],
    shortDescription:
      'Low architectural teak media console with vertical slatted sliding doors, concealed cable channels and antique brass legs.',
    description:
      'Balanced, airy and impeccably joined, our Solid Wood TV Console blends slatted tropical ventilation with discreet modern storage for living rooms and media lounges.',
    woodOrMaterial: 'Solid Teak & Brushed Brass',
    finishOptions: ['Warm Satin Teak', 'Deep Mahogany'],
    dimensions: '190 × 45 × 54 cm',
    specs: [
      { label: 'Timber', value: 'Solid Kiln-Dried Teak' },
      { label: 'Hardware', value: 'Antique Brushed Brass' },
      { label: 'Doors', value: 'Breathable Slatted Sliding Panels' },
      { label: 'Cable Routing', value: 'Concealed Rear Channels' },
    ],
  },
  {
    id: 'luxury-accent-chair',
    name: 'Luxury Accent Chair',
    sinhalaSubtitle: 'වේවැල් සහ තේක්ක අසුන',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Modern Ceylon Collection',
    price: 95000,
    isDemoPrice: true,
    image: '/images/product-accent-chair.jpg',
    gallery: ['/images/product-accent-chair.jpg', '/images/hotel-villa.jpg'],
    shortDescription:
      'Sculpted solid teak lounge chair with hand-woven natural rattan cane side panels and tailored warm-ivory linen cushions.',
    description:
      'A refined homage to Sri Lankan verandah seating, reimagined for contemporary living rooms, reading corners and boutique hotel suites.',
    woodOrMaterial: 'Solid Teak, Natural Cane & Linen',
    finishOptions: ['Natural Satin Teak', 'Smoked Teak'],
    dimensions: '74 × 80 × 78 cm',
    specs: [
      { label: 'Frame', value: 'Hand-Shaped Solid Teak' },
      { label: 'Weave', value: 'Traditional Hand-Woven Rattan Cane' },
      { label: 'Cushion', value: 'Removable Ivory Linen Covers' },
      { label: 'Use', value: 'Living Room, Study or Verandah' },
    ],
    badge: 'Artisan Favorite',
  },
  {
    id: 'embekke-sideboard-credenza',
    name: 'Embekke Fluted Sideboard',
    sinhalaSubtitle: 'කැටයම් සයිඩ්බෝඩ් කැබිනට්ටුව',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Mahogany Signature Collection',
    price: 215000,
    isDemoPrice: true,
    image: '/images/space-storage.jpg',
    gallery: ['/images/space-storage.jpg', '/images/craft-detail.jpg'],
    shortDescription:
      'Handcrafted solid mahogany dining credenza with finely carved fluted doors, adjustable timber shelves and muted brass pulls.',
    description:
      'Equally at home in a formal dining room or grand entrance foyer, this substantial sideboard showcases precision woodworking and understated Kandyan relief geometry.',
    woodOrMaterial: 'Solid Mahogany & Muted Brass',
    finishOptions: ['Deep Heritage Mahogany', 'Antique Wood Brown'],
    dimensions: '180 × 48 × 82 cm',
    specs: [
      { label: 'Timber', value: 'Solid Seasoned Mahogany' },
      { label: 'Storage', value: '4 Soft-Close Doors & Interior Drawers' },
      { label: 'Handles', value: 'Custom Cast Antique Brass' },
    ],
  },
  {
    id: 'walawwa-study-desk',
    name: 'Walawwa Executive Study Desk',
    sinhalaSubtitle: 'වලව්ව කාර්යාල මේසය',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Mahogany Signature Collection',
    price: 195000,
    isDemoPrice: true,
    image: '/images/space-office.jpg',
    gallery: ['/images/space-office.jpg', '/images/craft-grain.jpg'],
    shortDescription:
      'Architectural solid mahogany writing desk with dovetail drawers, brass pulls and generous leather-inlay writing surface.',
    description:
      'Crafted for architects, founders and private libraries, combining generous workspace with enduring traditional joinery.',
    woodOrMaterial: 'Solid Mahogany & Antique Brass',
    finishOptions: ['Deep Heritage Mahogany', 'Warm Satin Teak'],
    dimensions: '165 × 78 × 76 cm',
    specs: [
      { label: 'Timber', value: 'Solid Mahogany' },
      { label: 'Drawers', value: '3 Dovetail Soft-Close Drawers' },
      { label: 'Cable Port', value: 'Flush Brass Grommet' },
    ],
  },
  {
    id: 'verandah-teak-lounge-set',
    name: 'Verandah Solid Teak Lounge Set',
    sinhalaSubtitle: 'එළිමහන් තේක්ක විවේක කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Living Room Sets',
    collection: 'The Contemporary Living Collection',
    price: 345000,
    isDemoPrice: true,
    image: '/images/space-outdoor.jpg',
    gallery: ['/images/space-outdoor.jpg', '/images/hotel-villa.jpg'],
    shortDescription:
      'Weather-treated solid teak outdoor sofa, twin armchairs and slatted coffee table with moisture-resistant cream cushions.',
    description:
      'Engineered specifically for Sri Lanka’s tropical climate, finished with natural marine-grade timber oil and quick-dry outdoor upholstery.',
    woodOrMaterial: 'Weather-Treated Solid Teak',
    finishOptions: ['Natural Oiled Teak'],
    dimensions: 'Sofa: 210 × 86 × 74 cm + Table: 120 × 65 cm',
    specs: [
      { label: 'Timber', value: 'High-Oil Plantation Teak' },
      { label: 'Fabric', value: 'UV & Moisture Resistant Outdoor Linen' },
      { label: 'Includes', value: '3-Seater Sofa, 2 Armchairs, Coffee Table' },
    ],
  },

  // MATTRESSES
  {
    id: 'premium-orthopedic-mattress',
    name: 'Premium Orthopedic Mattress',
    sinhalaSubtitle: 'වෛද්‍යමය සුවපහසු මෙට්ටය',
    mainCategory: 'Mattresses',
    subCategory: 'Mattresses',
    price: 85000,
    isDemoPrice: true,
    image: '/images/cat-mattress.jpg',
    gallery: ['/images/cat-mattress.jpg', '/images/product-mattress-foam.jpg'],
    shortDescription:
      'Firm spinal-alignment orthopedic mattress crafted with high-density bonded support core and breathable organic cotton quilting.',
    description:
      'Engineered for restorative spinal posture in tropical humidity, wrapped in cool-touch organic cotton ticking with tailored piping.',
    woodOrMaterial: 'High-Density Orthopedic Core & Organic Cotton',
    finishOptions: ['King (72" × 78")', 'Queen (60" × 75")', 'Double (48" × 75")'],
    dimensions: '72" × 78" × 10" (Standard King)',
    specs: [
      { label: 'Firmness', value: 'Medium-Firm Orthopedic Support' },
      { label: 'Cover', value: 'Breathable Quilted Organic Cotton' },
      { label: 'Ventilation', value: 'Tropical Airflow Side Gussets' },
      { label: 'Height', value: '10 Inches (25 cm)' },
    ],
    badge: 'Spine Care',
  },
  {
    id: 'luxury-memory-foam-mattress',
    name: 'Luxury Memory Foam Mattress',
    sinhalaSubtitle: 'මෙමරි ෆෝම් සුඛෝපභෝගී මෙට්ටය',
    mainCategory: 'Mattresses',
    subCategory: 'Mattresses',
    price: 115000,
    isDemoPrice: true,
    image: '/images/product-mattress-foam.jpg',
    gallery: ['/images/product-mattress-foam.jpg', '/images/cat-mattress.jpg'],
    shortDescription:
      'Multi-layer cooling gel memory foam mattress that contours gently to pressure points while maintaining cool airflow.',
    description:
      'Combines an open-cell cooling memory foam comfort layer with a resilient transition base, finished in softly quilted warm-ivory jacquard fabric.',
    woodOrMaterial: 'Cooling Gel Memory Foam & Jacquard Knit',
    finishOptions: ['King (72" × 78")', 'Queen (60" × 75")'],
    dimensions: '72" × 78" × 11" (Standard King)',
    specs: [
      { label: 'Firmness', value: 'Plush-Medium Contouring' },
      { label: 'Cooling', value: 'Open-Cell Gel Infused Foam' },
      { label: 'Motion Isolation', value: 'Zero Partner Disturbance' },
      { label: 'Height', value: '11 Inches (28 cm)' },
    ],
    badge: 'Pressure Relief',
  },
  {
    id: 'king-pocket-spring-mattress',
    name: 'King Size Pocket Spring Mattress',
    sinhalaSubtitle: 'පොකට් ස්ප්‍රින්ග් කිංග් මෙට්ටය',
    mainCategory: 'Mattresses',
    subCategory: 'Mattresses',
    price: 145000,
    isDemoPrice: true,
    image: '/images/cat-mattress.jpg',
    gallery: ['/images/cat-mattress.jpg', '/images/hero-bedroom.jpg'],
    shortDescription:
      'Boutique-hotel grade individually wrapped pocket spring mattress topped with natural latex pillow-top comfort.',
    description:
      'Hundreds of individually encased steel coils respond independently to movement, topped with natural Sri Lankan latex foam for buoyant, hotel-caliber sleep.',
    woodOrMaterial: 'Individually Encased Pocket Springs & Natural Latex',
    finishOptions: ['King (72" × 78")', 'Super King (78" × 78")'],
    dimensions: '72" × 78" × 12" (Hotel Pillow-Top)',
    specs: [
      { label: 'Core', value: '5-Zone Individual Pocket Springs' },
      { label: 'Comfort Top', value: 'Natural Sri Lankan Latex Layer' },
      { label: 'Edge Support', value: 'Reinforced Perimeter Encasement' },
      { label: 'Height', value: '12 Inches (30 cm)' },
    ],
    badge: 'Hotel Grade',
  },

  // POWER TOOLS
  {
    id: 'professional-cordless-drill',
    name: 'Professional Cordless Drill',
    sinhalaSubtitle: 'වෘත්තීය රැහැන් රහිත ඩ්‍රිල් යන්ත්‍රය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Cordless Tools',
    price: 28500,
    isDemoPrice: true,
    image: '/images/tool-drill.jpg',
    gallery: ['/images/tool-drill.jpg', '/images/cat-powertools.jpg'],
    shortDescription:
      'Brushless 20V precision cordless drill/driver engineered for fine joinery, cabinetry installation and hardwood fastening.',
    description:
      'Balanced for all-day workshop control with a 21-stage torque clutch, all-metal keyless chuck and dual lithium-ion battery packs for uninterrupted craftsmanship.',
    woodOrMaterial: 'Brushless Motor & Machined Alloy Chuck',
    dimensions: '20V Max | 65 Nm Torque | 1.4 kg',
    specs: [
      { label: 'Voltage', value: '20V Brushless Lithium-Ion' },
      { label: 'Max Torque', value: '65 Nm (21+1 Clutch)' },
      { label: 'No-Load Speed', value: '0–550 / 0–2,000 RPM' },
      { label: 'Chuck Capacity', value: '13mm All-Metal Keyless' },
    ],
    badge: 'Workshop Essential',
  },
  {
    id: 'electric-wood-sander',
    name: 'Electric Wood Sander',
    sinhalaSubtitle: 'විදුලි ලී සැන්ඩර් යන්ත්‍රය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Sanding & Finishing',
    price: 24500,
    isDemoPrice: true,
    image: '/images/tool-sander-saw.jpg',
    gallery: ['/images/tool-sander-saw.jpg', '/images/cat-powertools.jpg'],
    shortDescription:
      'Variable-speed random orbital wood sander with low-vibration ergonomics and fine micro-filter dust extraction.',
    description:
      'Designed for swirl-free surface preparation on mahogany, teak and fine veneers prior to hand-oiling or satin lacquer finishing.',
    woodOrMaterial: 'Die-Cast Aluminum Base & Soft-Grip Housing',
    dimensions: '125mm Pad | 350W | 6-Speed Control',
    specs: [
      { label: 'Power Input', value: '350W Precision Motor' },
      { label: 'Orbit Diameter', value: '2.5mm Fine Finish' },
      { label: 'Speed Range', value: '6,000 – 12,000 OPM' },
      { label: 'Dust System', value: 'Integrated Micro-Filter Box & Vacuum Port' },
    ],
  },
  {
    id: 'precision-circular-saw',
    name: 'Circular Saw',
    sinhalaSubtitle: 'වෘත්තීය රවුම් කියත',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Cutting Tools',
    price: 42000,
    isDemoPrice: true,
    image: '/images/tool-sander-saw.jpg',
    gallery: ['/images/tool-sander-saw.jpg', '/images/cat-powertools.jpg'],
    shortDescription:
      'Heavy-duty 185mm woodworking circular saw with cast magnesium shoe, bevel scale and fine-tooth carbide blade.',
    description:
      'Delivers clean, splinter-free rip and crosscuts through dense Sri Lankan hardwoods including teak, jak and seasoned mahogany.',
    woodOrMaterial: 'Cast Magnesium Base & 40T Carbide Blade',
    dimensions: '185mm Blade | 1,600W | 64mm Cut Depth',
    specs: [
      { label: 'Motor Power', value: '1,600W High-Torque' },
      { label: 'Blade Diameter', value: '185mm (40-Tooth Fine Timber)' },
      { label: 'Max Cut Depth (90°)', value: '64mm' },
      { label: 'Bevel Capacity', value: '0° – 56° Positive Stops' },
    ],
    badge: 'Hardwood Rated',
  },
  {
    id: 'woodworking-router',
    name: 'Woodworking Router',
    sinhalaSubtitle: 'ලී කැටයම් රවුටර් යන්ත්‍රය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Woodworking Tools',
    price: 38500,
    isDemoPrice: true,
    image: '/images/cat-powertools.jpg',
    gallery: ['/images/cat-powertools.jpg', '/images/tool-drill.jpg'],
    shortDescription:
      'Dual-base plunge and fixed woodworking router with micro-depth adjustment for decorative moldings, fluting and mortises.',
    description:
      'Built for furniture makers and architectural joiners executing crisp fluted door panels, edge profiles and precision mortise joints.',
    woodOrMaterial: 'CNC Machined Aluminum Base & Brass Turret',
    dimensions: '1,400W | 8mm & 12mm Collets',
    specs: [
      { label: 'Motor Power', value: '1,400W Soft-Start Electronic' },
      { label: 'Speed Range', value: '10,000 – 24,000 RPM Variable' },
      { label: 'Plunge Stroke', value: '55mm Micro-Adjustable' },
      { label: 'Collet Sizes', value: '6mm, 8mm & 12mm Included' },
    ],
  },
  {
    id: 'artisan-workshop-accessory-set',
    name: 'Precision Drill & Fastening Kit',
    sinhalaSubtitle: 'වඩු වැඩ උපාංග කට්ටලය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Workshop Accessories',
    price: 18500,
    isDemoPrice: true,
    image: '/images/tool-drill.jpg',
    gallery: ['/images/tool-drill.jpg', '/images/craft-grain.jpg'],
    shortDescription:
      'Curated 48-piece brad-point hardwood drill bit, countersink and brass-gauge fastening kit in a fitted timber case.',
    description:
      'Everything a professional cabinetmaker requires for clean doweling, concealed hinge boring and precision hardwood fastening.',
    woodOrMaterial: 'HSS-G Ground Steel & Solid Timber Box',
    dimensions: '48-Piece Curated Set',
    specs: [
      { label: 'Drill Bits', value: 'Brad-Point Hardwood 3mm – 12mm' },
      { label: 'Extras', value: 'Forstner Hinge Bits & Depth Collars' },
      { label: 'Storage', value: 'Fitted Hardwood Presentation Case' },
    ],
  },
];

export const ROOM_PACKAGES: RoomPackage[] = [
  {
    id: 'heritage-bedroom',
    name: 'The Heritage Bedroom',
    category: 'Complete Bedroom Packages',
    tagline: 'A serene master suite anchored by hand-carved mahogany',
    priceLabel: 'From Rs. 545,000 (Demo)',
    isDemoPrice: true,
    image: '/images/hero-bedroom.jpg',
    description:
      'Thoughtfully proportioned for luxury master bedrooms, uniting Kandyan-inspired timber craft with tailored sleep comfort.',
    includes: [
      'King size hand-carved solid wood bed',
      'Two matching bedside tables with brass pulls',
      'Three-door solid timber wardrobe',
      'Dressing table with framed mirror & upholstered stool',
      'Premium Orthopedic or Pocket Spring King Mattress',
    ],
    recommendedTimber: ['Seasoned Mahogany', 'Grade-A Teak'],
    leadTime: '4–6 weeks bespoke finishing',
  },
  {
    id: 'signature-living',
    name: 'The Signature Living Room',
    category: 'Complete Living Room Packages',
    tagline: 'Architectural seating and warm timber presence',
    priceLabel: 'From Rs. 695,000 (Demo)',
    isDemoPrice: true,
    image: '/images/hero-living.jpg',
    description:
      'A complete living hall composition designed around natural light, generous seating and timeless Sri Lankan joinery.',
    includes: [
      'Complete 3+2+1 luxury upholstered sofa set',
      'Solid hardwood sculpted coffee table',
      'Slatted solid teak TV media console',
      'Pair of matching timber side tables',
    ],
    recommendedTimber: ['Seasoned Mahogany', 'Plantation Teak'],
    leadTime: '4–5 weeks tailored upholstery',
  },
  {
    id: 'grand-dining',
    name: 'The Grand Dining Suite',
    category: 'Complete Dining Room Packages',
    tagline: 'Crafted for generations of Sri Lankan hospitality',
    priceLabel: 'From Rs. 560,000 (Demo)',
    isDemoPrice: true,
    image: '/images/space-dining.jpg',
    description:
      'Pairs our signature wide-plank eight-seater dining table with matching fluted sideboard storage for effortless entertaining.',
    includes: [
      'Eight-seater solid teak dining table',
      'Eight ergonomically curved linen-seat dining chairs',
      'Embekke fluted solid wood sideboard credenza',
    ],
    recommendedTimber: ['Grade-A Teak', 'Solid Mahogany'],
    leadTime: '4–6 weeks',
  },
  {
    id: 'newly-married-home',
    name: 'The Newly Married Couple Package',
    category: 'Newly Married Couple Packages',
    tagline: 'An effortless, cohesive beginning for your first home',
    priceLabel: 'From Rs. 1,180,000 (Demo)',
    isDemoPrice: true,
    image: '/images/space-storage.jpg',
    description:
      'A curated foundational ensemble coordinating your master bedroom, living room and dining space in one harmonious timber finish.',
    includes: [
      'Master King Bed, 2 Bedside Tables & Wardrobe',
      'Luxury Memory Foam King Mattress',
      '3+2 Contemporary Sofa Set & Coffee Table',
      'Six-Seater Solid Wood Dining Table & Chairs',
      'Solid Wood TV Console',
    ],
    recommendedTimber: ['Seasoned Mahogany', 'Plantation Teak'],
    leadTime: '6–8 weeks coordinated delivery',
  },
  {
    id: 'complete-home',
    name: 'The Complete Home',
    category: 'Complete House Furniture Packages',
    tagline: 'A unified furniture architecture across every room',
    priceLabel: 'Custom Quotation',
    image: '/images/hero-interior.jpg',
    description:
      'Designed in collaboration with homeowners and architects to furnish multi-bedroom residences with consistent wood tones, fabrics and carved detailing.',
    includes: [
      'Formal Living Room & Family Lounge suites',
      'Master Bedroom & Guest Bedroom full sets with mattresses',
      'Eight-Seater Dining Suite & Sideboard',
      'Home Office writing desk & shelving',
      'Verandah solid teak outdoor seating',
    ],
    recommendedTimber: ['Mahogany', 'Teak', 'Custom Timber Pairing'],
    leadTime: '8–12 weeks project schedule',
  },
  {
    id: 'luxury-villa-hotel',
    name: 'Luxury Villa & Boutique Hotel Package',
    category: 'Luxury Villa & Hotel Packages',
    tagline: 'Commercial-grade heritage craft for Sri Lankan hospitality',
    priceLabel: 'Custom Project Quotation',
    image: '/images/hotel-villa.jpg',
    description:
      'End-to-end furniture manufacturing and timber interior execution for boutique hotels, hill-country bungalows and coastal villas.',
    includes: [
      'Guest suite beds, wardrobes, desks & luggage benches',
      'Lobby, verandah & restaurant custom teak furniture',
      'Hotel-grade pocket spring mattresses',
      'Carved reception counters, doors & decorative partitions',
    ],
    recommendedTimber: ['Plantation Teak', 'Seasoned Mahogany', 'Woven Cane'],
    leadTime: 'Tailored to architectural schedule',
  },
  {
    id: 'custom-interior-package',
    name: 'Bespoke Architectural Interior Package',
    category: 'Custom Interior Packages',
    tagline: 'Walls, staircases, cabinetry and doors shaped in timber',
    priceLabel: 'Custom Quotation',
    image: '/images/interior-custom.jpg',
    description:
      'Complete custom interior woodwork fabricated in our workshops and installed with architectural precision.',
    includes: [
      'Fluted wooden wall paneling & ceiling treatments',
      'Custom pantry cupboards & walk-in wardrobe joinery',
      'Solid timber staircases & handrails',
      'Hand-carved entrance doors & decorative lattice partitions',
    ],
    recommendedTimber: ['Burma-Tone Teak', 'Solid Mahogany'],
    leadTime: 'Site measurement & phased installation',
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'gal-1',
    title: 'Colombo Residence Living Hall',
    location: 'Colombo 07 — Private Residence',
    category: 'Living Rooms',
    image: '/images/hero-living.jpg',
    aspect: 'wide',
    framed: true,
    description:
      'Contemporary tropical living room anchored by custom mahogany seating, carved timber pillars and sunlit lime-plaster walls.',
    materials: 'Seasoned Mahogany, Warm Ivory Linen, Natural Timber Flooring',
  },
  {
    id: 'gal-2',
    title: 'Kandyan Heritage Master Suite',
    location: 'Kandy — Hill Country Home',
    category: 'Bedrooms',
    image: '/images/hero-bedroom.jpg',
    aspect: 'tall',
    description:
      'Hand-carved solid mahogany king bed and bespoke bedside cabinetry inspired by classical Kandyan timber proportions.',
    materials: 'Solid Mahogany, Hand-Chiseled Relief, Organic Ivory Linen',
  },
  {
    id: 'gal-3',
    title: 'Fluted Teak Staircase & Atrium',
    location: 'Nawala — Architectural Residence',
    category: 'Custom Interiors',
    image: '/images/hero-interior.jpg',
    aspect: 'tall',
    framed: true,
    description:
      'Floor-to-ceiling fluted teak wall paneling paired with a sculptural custom mahogany staircase.',
    materials: 'Plantation Teak, Solid Mahogany, Lime Plaster',
  },
  {
    id: 'gal-4',
    title: 'Eight-Seater Modern Ceylon Dining',
    location: 'Galle — Coastal Villa',
    category: 'Dining Rooms',
    image: '/images/space-dining.jpg',
    aspect: 'square',
    description:
      'Wide-plank teak dining table with gently curved chairs designed for long family gatherings.',
    materials: 'Grade-A Teak, Natural Satin Oil, Cream Linen',
  },
  {
    id: 'gal-5',
    title: 'Carved Entrance Doors & Pantry',
    location: 'Rajagiriya — Luxury Residence',
    category: 'Custom Interiors',
    image: '/images/interior-custom.jpg',
    aspect: 'wide',
    description:
      'Bespoke carved mahogany double entrance doors, decorative timber screen partition and custom teak pantry cabinetry.',
    materials: 'Solid Mahogany, Fluted Teak, Brushed Brass',
  },
  {
    id: 'gal-6',
    title: 'Hill-Country Boutique Villa Verandah',
    location: 'Hatton — Hospitality Project',
    category: 'Hotels & Villas',
    image: '/images/hotel-villa.jpg',
    aspect: 'square',
    framed: true,
    description:
      'Custom teak and woven cane verandah lounge furniture overlooking misty tea-country gardens.',
    materials: 'Weather-Treated Teak, Hand-Woven Cane, Outdoor Linen',
  },
  {
    id: 'gal-7',
    title: 'Embekke-Inspired Carved Relief',
    location: 'KADALLA Artisan Workshop',
    category: 'Heritage Furniture',
    image: '/images/craft-detail.jpg',
    aspect: 'square',
    description:
      'Close study of traditional palapethi lotus petals and flowing foliage hand-carved into aged teak.',
    materials: 'Seasoned Hardwood, Traditional Hand Chisels',
  },
  {
    id: 'gal-8',
    title: 'Walawwa Private Study',
    location: 'Colombo 05 — Private Library',
    category: 'Heritage Furniture',
    image: '/images/space-office.jpg',
    aspect: 'tall',
    description:
      'Custom solid mahogany executive desk and floor-to-ceiling built-in library shelving.',
    materials: 'Solid Mahogany, Antique Brass, Cognac Leather',
  },
  {
    id: 'gal-9',
    title: 'Tropical Courtyard Teak Lounge',
    location: 'Bentota — Boutique Retreat',
    category: 'Hotels & Villas',
    image: '/images/space-outdoor.jpg',
    aspect: 'wide',
    description:
      'Sunlit outdoor verandah ensemble crafted from high-oil solid teak and neutral limestone.',
    materials: 'Plantation Teak, Weather-Resistant Linen',
  },
];

export const CRAFT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Timber Selection & Seasoning',
    sinhala: 'දැව තේරීම',
    description:
      'Responsibly sourced Sri Lankan mahogany, teak and local hardwoods are carefully graded for grain continuity and seasoned to withstand tropical humidity.',
  },
  {
    step: '02',
    title: 'Architectural Drafting & Proportion',
    sinhala: 'සැලසුම් නිර්මාණය',
    description:
      'Every piece begins as a measured architectural drawing balancing ergonomic contemporary comfort with subtle Kandyan visual harmony.',
  },
  {
    step: '03',
    title: 'Traditional Joinery & Hand Carving',
    sinhala: 'අත් කැටයම් ශිල්පය',
    description:
      'Mortise-and-tenon joints provide generational structural integrity, while skilled artisans chisel liyawela and floral reliefs by hand.',
  },
  {
    step: '04',
    title: 'Hand-Sanding & Satin Natural Finishing',
    sinhala: 'නිමාව සහ ඔප දැමීම',
    description:
      'Progressive hand-sanding and breathable matte oil or satin lacquers reveal the natural warmth and tactile depth of the timber without artificial gloss.',
  },
  {
    step: '05',
    title: 'White-Glove Placement in Your Home',
    sinhala: 'නිවහනට පිළිගැන්වීම',
    description:
      'Delivered and assembled with care by our own installation craftsmen so each piece settles effortlessly into your space.',
  },
];

export const CONTACT_DETAILS = {
  isPlaceholder: true,
  phoneDisplay: '+94 11 000 0000 (Placeholder)',
  phoneHref: 'tel:+94110000000',
  whatsappNumber: '94770000000',
  whatsappDisplay: '+94 77 000 0000 (Placeholder)',
  email: 'hello@kadalla-placeholder.lk',
  showroomAddress: 'No. 00, Heritage Avenue, Colombo / Kandy Road, Sri Lanka (Replaceable Showroom Address)',
  hours: [
    { days: 'Monday – Saturday', time: '9:30 AM – 6:30 PM (Placeholder)' },
    { days: 'Sunday', time: '10:30 AM – 5:00 PM — By Appointment (Placeholder)' },
  ],
};
