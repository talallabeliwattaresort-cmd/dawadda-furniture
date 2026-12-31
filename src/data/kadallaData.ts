export type MainCategory =
  | 'Furniture'
  | 'Electrical & Home Appliances'
  | 'Power Tools'
  | 'Mattresses';

export type CatalogueTab =
  | 'All Products'
  | 'Furniture'
  | 'Melamine Furniture'
  | 'Electrical & Home Appliances'
  | 'Power Tools'
  | 'Mattresses'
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

export type ElectricalSubCategory =
  | 'All Appliances'
  | 'Kitchen Appliances'
  | 'Washing Machines'
  | 'Home Appliances';

export interface Product {
  id: string;
  name: string;
  sku?: string;
  brand?: string;
  sinhalaSubtitle?: string;
  mainCategory: MainCategory;
  subCategory: CatalogueTab;
  powerToolCategory?: PowerToolSubCategory;
  electricalCategory?: ElectricalSubCategory;
  collection?: string;
  price: number; // Sri Lankan Rupees (LKR)
  isDemoPrice?: boolean;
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
  priceLabel: string;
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
  gallery?: string[];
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
    eyebrow: 'Dewadda by Ivory Furnitures & Wood Workers',
    sinhala: 'සියලුම ආකාරයේ ගෘහ භාණ්ඩ සහ ලී බඩු',
    titleLine1: 'STYLISH, DURABLE',
    titleLine2: 'CRAFTED FOR LIVING.',
    subtitle:
      'Sales of solid wood & melamine furniture, Innovex home appliances, power tools, and bespoke customised orders from Malpana, Kengalle.',
    image: '/images/hero-living.webp',
    categoryLabel: '01 — Furniture Items & Custom Woodwork',
    ctaLink: '/furniture',
  },
  {
    id: 'bedroom',
    eyebrow: 'Handcrafted Timber & Piyestra / Kingstar Melamine',
    sinhala: 'අපේ උරුමය. අපේ නිර්මාණය.',
    titleLine1: 'REST WITHIN',
    titleLine2: 'TIMELESS QUALITY.',
    subtitle:
      'Complete bedroom suites, wardrobes, dining sets and custom-built furniture tailored to your home.',
    image: '/images/hero-bedroom.webp',
    categoryLabel: '02 — Bedroom & Home Packages',
    ctaLink: '/packages',
  },
  {
    id: 'interiors',
    eyebrow: 'Custom Workshop Manufacturing — Malpana, Kengalle',
    sinhala: 'ඔබේ අදහසට අනුව නිෂ්පාදනය',
    titleLine1: 'BESPOKE ORDERS',
    titleLine2: 'BUILT TO MEASURE.',
    subtitle:
      'Upload a photo of your desired design and let Ivory Furnitures and Wood Workers manufacture it to your exact specifications.',
    image: '/images/hero-interior.webp',
    categoryLabel: '03 — Custom Workshop Orders',
    ctaLink: '/workshop',
  },
];

export const MAIN_CATEGORIES = [
  {
    id: 'furniture',
    title: 'Furniture Items',
    sinhala: 'සියලුම ආකාරයේ ගෘහ භාණ්ඩ / ලී බඩු',
    description:
      'All types of solid wood furniture, room sets, Piyestra & Kingstar melamine furniture, mattresses and custom-crafted heirloom pieces.',
    image: '/images/card-living.webp',
    link: '/furniture',
    count: 'Solid Wood · Piyestra · Kingstar',
  },
  {
    id: 'electrical',
    title: 'Electrical & Appliances',
    sinhala: 'විදුලි සහ ගෘහ උපකරණ',
    description:
      'Trusted Innovex kitchen appliances, rice cookers, semi-automatic washing machines and everyday home electrical equipment.',
    image: '/images/cat-electrical.webp',
    link: '/electrical',
    count: 'Innovex Home & Kitchen',
  },
  {
    id: 'power-tools',
    title: 'Power Tools',
    sinhala: 'වඩු කර්මාන්ත උපකරණ',
    description:
      'Dependable Humhon, SMT & Wipro cordless drills, sanders, circular saws, routers and workshop accessories.',
    image: '/images/cat-powertools.webp',
    link: '/power-tools',
    count: 'Humhon · SMT · Wipro',
  },
];

export const SPACES: SpaceItem[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    sinhala: 'විසිත්ත කාමරය',
    tagline: 'Composed around conversation and warm timber',
    description:
      'Upholstered sofas framed in seasoned mahogany, sculptural coffee tables, and slatted consoles built in our Malpana workshop.',
    image: '/images/card-living.webp',
    catalogueFilter: 'Living Room Sets',
    itemCount: 'Living Suites & Lounge Pieces',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    sinhala: 'නිදන කාමරය',
    tagline: 'Quiet sanctuaries of hardwood & modern melamine',
    description:
      'From hand-carved king beds to Piyestra & Kingstar melamine wardrobes and dressing tables crafted for lasting everyday comfort.',
    image: '/images/card-bedroom.webp',
    catalogueFilter: 'Bedroom Sets',
    itemCount: 'Beds, Wardrobes & Suites',
  },
  {
    id: 'dining-room',
    name: 'Dining Room',
    sinhala: 'කෑම කාමරය',
    tagline: 'Generous solid teak tables made for gathering',
    description:
      'Solid timber dining tables paired with ergonomically curved chairs and matching sideboards built for Sri Lankan family hospitality.',
    image: '/images/space-dining.webp',
    catalogueFilter: 'Dining Sets',
    itemCount: 'Dining Tables & Chairs',
  },
  {
    id: 'home-office',
    name: 'Home Office',
    sinhala: 'කාර්යාල අවකාශය',
    tagline: 'Focused elegance in solid wood and melamine',
    description:
      'Executive writing desks, Kingstar melamine office workstations, bookshelves and tailored seating for productive home offices.',
    image: '/images/space-office.webp',
    catalogueFilter: 'Individual Furniture',
    itemCount: 'Desks & Study Units',
  },
  {
    id: 'outdoor',
    name: 'Outdoor Furniture',
    sinhala: 'එළිමහන් අවකාශය',
    tagline: 'Weather-seasoned teak for tropical verandahs',
    description:
      'Naturally oiled plantation teak lounge sets and slatted verandah tables built to weather gracefully through sun and rain.',
    image: '/images/space-outdoor.webp',
    catalogueFilter: 'Furniture',
    itemCount: 'Verandah & Garden Teak',
  },
  {
    id: 'storage',
    name: 'Cabinets & Storage',
    sinhala: 'කැබිනට් සහ ගබඩා',
    tagline: 'Solid wood credenzas & Piyestra / Kingstar melamine',
    description:
      'Hand-finished mahogany sideboards, TV consoles and durable Piyestra & Kingstar melamine cupboards for organized living.',
    image: '/images/space-storage.webp',
    catalogueFilter: 'Melamine Furniture',
    itemCount: 'Wardrobes & Cabinets',
  },
  {
    id: 'interior-decor',
    name: 'Custom Workshop Orders',
    sinhala: 'විශේෂ ඇණවුම් නිෂ්පාදන',
    tagline: 'Customised furniture, pantry cupboards & doors',
    description:
      'Share a photo or dimension with our Kengalle workshop team for bespoke wooden partitions, carved doors, pantry units and custom furniture.',
    image: '/images/interior-custom.webp',
    catalogueFilter: 'Furniture',
    itemCount: 'Bespoke Woodcraft',
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'kandyan-heritage',
    name: 'The Kandyan Heritage Collection',
    subtitle: 'Traditional Carving & Solid Hardwood Joinery',
    atmosphere: 'Carved headboards, curved chair backs, liyawela motifs & deep mahogany.',
    description:
      'Crafted in Kengalle, Kandy, each solid timber piece reflects enduring Sri Lankan woodcarving heritage balanced with modern comfort.',
    timber: 'Kiln-Seasoned Sri Lankan Mahogany',
    image: '/images/card-bedroom.webp',
    accentImage: '/images/craft-detail.webp',
  },
  {
    id: 'modern-ceylon',
    name: 'The Modern Ceylon Collection',
    subtitle: 'Tropical Modernism & Woven Cane',
    atmosphere: 'Clean architectural silhouettes, natural teak grain & sunlit ivory upholstery.',
    description:
      'Pairing slender solid teak frames with hand-woven cane and breathable fabrics for contemporary Sri Lankan homes.',
    timber: 'Plantation Grade-A Teak & Cane',
    image: '/images/space-dining.webp',
    accentImage: '/images/product-accent-chair.webp',
  },
  {
    id: 'melamine-living',
    name: 'Piyestra & Kingstar Melamine',
    subtitle: 'Modern Wardrobes, Desks & Home Storage',
    atmosphere: 'Scratch-resistant woodgrain laminates, crisp lines & practical storage.',
    description:
      'Authorized selection of Piyestra and Kingstar melamine furniture designed for modern bedrooms, studies and compact living spaces.',
    timber: 'Piyestra & Kingstar Certified Melamine',
    image: '/images/product-melamine-wardrobe.webp',
    accentImage: '/images/space-storage.webp',
  },
  {
    id: 'contemporary-living',
    name: 'The Contemporary Living Collection',
    subtitle: 'Understated Warmth for Everyday Homes',
    atmosphere: 'Plush linen seating, fluted wooden consoles & serene verandah living.',
    description:
      'Stylish, durable and affordable furniture crafted by Ivory Furnitures and Wood Workers to enhance everyday living.',
    timber: 'Seasoned Teak, Mahogany & Natural Linen',
    image: '/images/card-living.webp',
    accentImage: '/images/product-console.webp',
  },
];

export const PRODUCTS: Product[] = [
  // SOLID WOOD FURNITURE
  {
    id: 'kandyan-heritage-bedroom-set',
    name: 'Kandyan Heritage Bedroom Set',
    sku: 'IF-BED-001',
    brand: 'Ivory Furnitures',
    sinhalaSubtitle: 'උඩරට උරුම නිදන කාමර කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Bedroom Sets',
    collection: 'The Kandyan Heritage Collection',
    price: 485000,
    isDemoPrice: true,
    image: '/images/card-bedroom.webp',
    gallery: ['/images/card-bedroom.webp', '/images/craft-detail.webp', '/images/craft-grain.webp'],
    shortDescription:
      'Complete master bedroom suite featuring a hand-carved mahogany king bed, twin bedside tables, wardrobe and dressing table.',
    description:
      'Sculpted by master artisans at Ivory Furnitures and Wood Workers from kiln-seasoned solid mahogany, featuring delicate relief carving, mortise-and-tenon joinery and hand-rubbed satin finish.',
    woodOrMaterial: 'Solid Seasoned Mahogany',
    finishOptions: ['Deep Heritage Mahogany', 'Warm Satin Teak', 'Natural Oil Finish'],
    dimensions: 'King Bed: 215 × 195 × 132 cm (Full 5-Piece Suite)',
    specs: [
      { label: 'Brand', value: 'Dewadda / Ivory Furnitures' },
      { label: 'Timber', value: 'Kiln-Dried Solid Mahogany' },
      { label: 'Includes', value: 'King Bed, 2 Bedside Tables, Wardrobe, Dresser' },
      { label: 'Joinery', value: 'Traditional Mortise & Tenon' },
    ],
    badge: 'Signature Suite',
  },
  {
    id: 'royal-mahogany-living-set',
    name: 'Royal Mahogany Living Room Set',
    sku: 'IF-LIV-002',
    brand: 'Ivory Furnitures',
    sinhalaSubtitle: 'මහෝගනී විසිත්ත කාමර කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Living Room Sets',
    collection: 'The Contemporary Living Collection',
    price: 625000,
    isDemoPrice: true,
    image: '/images/card-living.webp',
    gallery: ['/images/card-living.webp', '/images/product-accent-chair.webp', '/images/craft-grain.webp'],
    shortDescription:
      'Grand 3+2+1 solid mahogany living room ensemble upholstered in breathable warm-ivory linen with carved timber coffee table.',
    description:
      'Designed for Sri Lankan living rooms, this signature living suite pairs deep comfortable cushions with hand-finished solid mahogany framing and a matching sculpted center table.',
    woodOrMaterial: 'Solid Mahogany & Performance Linen',
    finishOptions: ['Deep Heritage Mahogany', 'Antique Walnut Tone'],
    dimensions: '3-Seater: 228 × 94 × 82 cm | 2-Seater: 168 × 94 cm',
    specs: [
      { label: 'Brand', value: 'Dewadda / Ivory Furnitures' },
      { label: 'Frame', value: 'Seasoned Solid Mahogany' },
      { label: 'Includes', value: '3-Seater, 2-Seater, Accent Chair, Coffee Table' },
      { label: 'Cushioning', value: 'High-Resilience Multi-Density Foam' },
    ],
    badge: 'Heritage Living',
  },
  {
    id: 'contemporary-teak-dining-set',
    name: 'Contemporary Teak Dining Set (8-Seater)',
    sku: 'IF-DIN-003',
    brand: 'Ivory Furnitures',
    sinhalaSubtitle: 'තේක්ක කෑම මේස කට්ටලය',
    mainCategory: 'Furniture',
    subCategory: 'Dining Sets',
    collection: 'The Modern Ceylon Collection',
    price: 385000,
    isDemoPrice: true,
    image: '/images/space-dining.webp',
    gallery: ['/images/space-dining.webp', '/images/craft-grain.webp', '/images/space-storage.webp'],
    shortDescription:
      'Eight-seater solid teak dining table with beveled edges and eight ergonomically curved timber dining chairs.',
    description:
      'Crafted from wide-plank seasoned teak, the Contemporary Teak Dining Set celebrates clean proportions with curved backrests and durable satin protection.',
    woodOrMaterial: 'Grade-A Seasoned Teak',
    finishOptions: ['Natural Satin Teak', 'Warm Honey Teak', 'Smoked Teak'],
    dimensions: 'Table: 240 × 105 × 76 cm (8-Seater)',
    specs: [
      { label: 'Brand', value: 'Dewadda / Ivory Furnitures' },
      { label: 'Timber', value: 'Solid Plantation Teak' },
      { label: 'Seating Capacity', value: '8 Guests' },
      { label: 'Finish', value: 'Matte Water-Resistant Natural Oil' },
    ],
    badge: 'Modern Ceylon',
  },
  {
    id: 'hand-carved-king-bed',
    name: 'Hand-Carved King Size Bed',
    sku: 'IF-BED-004',
    brand: 'Ivory Furnitures',
    sinhalaSubtitle: 'කැටයම් කළ කිංග් ඇඳ',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Kandyan Heritage Collection',
    price: 285000,
    isDemoPrice: true,
    image: '/images/card-bedroom.webp',
    gallery: ['/images/card-bedroom.webp', '/images/craft-hands.webp', '/images/craft-detail.webp'],
    shortDescription:
      'Statement solid mahogany king bed featuring a hand-carved Kandyan floral headboard and heavy-duty hardwood slat base.',
    description:
      'Hand-carved in our Malpana, Kengalle workshop by experienced woodworkers, combining traditional relief geometry with rock-solid mortise joinery.',
    woodOrMaterial: 'Solid Seasoned Mahogany',
    finishOptions: ['Deep Heritage Mahogany', 'Antique Wood Brown'],
    dimensions: '215 × 195 × 135 cm (Fits 72" × 78" King Mattress)',
    specs: [
      { label: 'Brand', value: 'Dewadda / Ivory Furnitures' },
      { label: 'Timber', value: '100% Solid Seasoned Mahogany' },
      { label: 'Headboard', value: 'Hand-Carved Floral Relief' },
      { label: 'Support', value: 'Heavy-Duty Hardwood Slats' },
    ],
  },
  {
    id: 'solid-wood-tv-console',
    name: 'Solid Wood TV Console',
    sku: 'IF-IND-005',
    brand: 'Ivory Furnitures',
    sinhalaSubtitle: 'තේක්ක මාධ්‍ය කොන්සෝලය',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Contemporary Living Collection',
    price: 145000,
    isDemoPrice: true,
    image: '/images/product-console.webp',
    gallery: ['/images/product-console.webp', '/images/card-living.webp', '/images/craft-grain.webp'],
    shortDescription:
      'Low architectural teak media console with vertical slatted sliding doors, concealed cable channels and brass legs.',
    description:
      'Balanced, airy and impeccably joined, our Solid Wood TV Console blends slatted ventilation with discreet modern storage for living rooms.',
    woodOrMaterial: 'Solid Teak & Brushed Brass',
    finishOptions: ['Warm Satin Teak', 'Deep Mahogany'],
    dimensions: '190 × 45 × 54 cm',
    specs: [
      { label: 'Brand', value: 'Dewadda / Ivory Furnitures' },
      { label: 'Timber', value: 'Solid Kiln-Dried Teak' },
      { label: 'Hardware', value: 'Antique Brushed Brass' },
      { label: 'Doors', value: 'Breathable Slatted Sliding Panels' },
    ],
  },
  {
    id: 'luxury-accent-chair',
    name: 'Cane & Teak Accent Chair',
    sku: 'IF-IND-006',
    brand: 'Ivory Furnitures',
    sinhalaSubtitle: 'වේවැල් සහ තේක්ක අසුන',
    mainCategory: 'Furniture',
    subCategory: 'Individual Furniture',
    collection: 'The Modern Ceylon Collection',
    price: 95000,
    isDemoPrice: true,
    image: '/images/product-accent-chair.webp',
    gallery: ['/images/product-accent-chair.webp', '/images/hotel-villa.webp', '/images/card-living.webp'],
    shortDescription:
      'Sculpted solid teak lounge chair with hand-woven natural rattan cane side panels and warm-ivory linen cushions.',
    description:
      'A refined homage to Sri Lankan verandah seating, built for living rooms, reading corners and boutique villas.',
    woodOrMaterial: 'Solid Teak, Natural Cane & Linen',
    finishOptions: ['Natural Satin Teak', 'Smoked Teak'],
    dimensions: '74 × 80 × 78 cm',
    specs: [
      { label: 'Brand', value: 'Dewadda / Ivory Furnitures' },
      { label: 'Frame', value: 'Hand-Shaped Solid Teak' },
      { label: 'Weave', value: 'Traditional Hand-Woven Rattan Cane' },
      { label: 'Cushion', value: 'Removable Ivory Linen Covers' },
    ],
    badge: 'Artisan Favorite',
  },

  // MELAMINE FURNITURE — PIYESTRA & KINGSTAR
  {
    id: 'piyestra-3door-wardrobe',
    name: 'Piyestra 3-Door Melamine Wardrobe',
    sku: 'PY-WRD-301',
    brand: 'Piyestra',
    sinhalaSubtitle: 'පියෙස්ට්‍රා මෙලමයින් අල්මාරිය',
    mainCategory: 'Furniture',
    subCategory: 'Melamine Furniture',
    collection: 'Piyestra & Kingstar Melamine',
    price: 88500,
    isDemoPrice: true,
    image: '/images/product-melamine-wardrobe.webp',
    gallery: [
      '/images/product-melamine-wardrobe.webp',
      '/images/space-storage.webp',
      '/images/card-bedroom.webp',
    ],
    shortDescription:
      'Spacious 3-door Piyestra melamine wardrobe with full-length hanging space, lockable shelving and modern two-tone finish.',
    description:
      'Authentic Piyestra melamine wardrobe engineered for Sri Lankan homes with moisture-resistant edge banding, smooth soft-close hinges and generous interior organization.',
    woodOrMaterial: 'Piyestra High-Density Melamine Board',
    finishOptions: ['Walnut & Ivory Cream', 'Classic Teak Finish', 'Dark Espresso'],
    dimensions: '120 × 52 × 185 cm',
    specs: [
      { label: 'Brand', value: 'Piyestra' },
      { label: 'Material', value: '18mm Scratch-Resistant Melamine' },
      { label: 'Compartments', value: 'Hanging Rail + 4 Storage Shelves' },
      { label: 'Hardware', value: 'Brushed Metal Handles & Safety Locks' },
    ],
    badge: 'Piyestra Melamine',
  },
  {
    id: 'kingstar-executive-desk',
    name: 'Kingstar Melamine Executive Office Desk',
    sku: 'KS-DSK-204',
    brand: 'Kingstar',
    sinhalaSubtitle: 'කිංග්ස්ටාර් මෙලමයින් කාර්යාල මේසය',
    mainCategory: 'Furniture',
    subCategory: 'Melamine Furniture',
    collection: 'Piyestra & Kingstar Melamine',
    price: 54000,
    isDemoPrice: true,
    image: '/images/space-office.webp',
    gallery: [
      '/images/space-office.webp',
      '/images/product-melamine-wardrobe.webp',
      '/images/space-storage.webp',
    ],
    shortDescription:
      'Durable Kingstar melamine study and executive table featuring lockable 3-drawer pedestal and cable grommet.',
    description:
      'Designed for home offices, students and commercial workspaces, offering a generous scratch-resistant melamine top and smooth-glide storage drawers.',
    woodOrMaterial: 'Kingstar Laminated Melamine',
    finishOptions: ['Natural Walnut', 'Mahogany Tone', 'Light Oak'],
    dimensions: '150 × 70 × 75 cm',
    specs: [
      { label: 'Brand', value: 'Kingstar' },
      { label: 'Material', value: 'High-Density Melamine Faced Chipboard' },
      { label: 'Drawers', value: '3 Lockable Side Drawers' },
      { label: 'Surface', value: 'Scratch & Heat Resistant' },
    ],
    badge: 'Kingstar Melamine',
  },
  {
    id: 'piyestra-storage-sideboard',
    name: 'Piyestra Multi-Purpose Storage Cabinet',
    sku: 'PY-CAB-118',
    brand: 'Piyestra',
    sinhalaSubtitle: 'පියෙස්ට්‍රා ගබඩා කැබිනට්ටුව',
    mainCategory: 'Furniture',
    subCategory: 'Melamine Furniture',
    collection: 'Piyestra & Kingstar Melamine',
    price: 62500,
    isDemoPrice: true,
    image: '/images/space-storage.webp',
    gallery: [
      '/images/space-storage.webp',
      '/images/product-melamine-wardrobe.webp',
      '/images/product-console.webp',
    ],
    shortDescription:
      'Versatile Piyestra melamine sideboard & pantry cabinet with adjustable shelves and concealed soft-close doors.',
    description:
      'Ideal for dining rooms, living areas or kitchens, combining easy-to-clean melamine finishes with sturdy internal shelving.',
    woodOrMaterial: 'Piyestra Certified Melamine',
    finishOptions: ['Warm Walnut', 'Teak Grain', 'Ivory & Wood'],
    dimensions: '140 × 44 × 85 cm',
    specs: [
      { label: 'Brand', value: 'Piyestra' },
      { label: 'Storage', value: '4 Doors & Adjustable Interior Shelves' },
      { label: 'Finish', value: 'Moisture-Sealed Edge Banding' },
    ],
    badge: 'Piyestra Melamine',
  },

  // MATTRESSES (also accessible under Furniture Items)
  {
    id: 'premium-orthopedic-mattress',
    name: 'Premium Orthopedic Mattress',
    sku: 'IF-MAT-101',
    brand: 'Ivory Sleep',
    sinhalaSubtitle: 'වෛද්‍යමය සුවපහසු මෙට්ටය',
    mainCategory: 'Mattresses',
    subCategory: 'Mattresses',
    price: 85000,
    isDemoPrice: true,
    image: '/images/cat-mattress.webp',
    gallery: ['/images/cat-mattress.webp', '/images/product-mattress-foam.webp', '/images/card-bedroom.webp'],
    shortDescription:
      'Firm spinal-alignment orthopedic mattress with high-density bonded support core and breathable cotton quilting.',
    description:
      'Engineered for restorative spinal posture in tropical humidity, wrapped in cool-touch cotton ticking with tailored piping.',
    woodOrMaterial: 'High-Density Orthopedic Core & Cotton',
    finishOptions: ['King (72" × 78")', 'Queen (60" × 75")', 'Double (48" × 75")'],
    dimensions: '72" × 78" × 10" (Standard King)',
    specs: [
      { label: 'Firmness', value: 'Medium-Firm Orthopedic Support' },
      { label: 'Cover', value: 'Breathable Quilted Cotton' },
      { label: 'Height', value: '10 Inches (25 cm)' },
    ],
    badge: 'Spine Care',
  },
  {
    id: 'luxury-memory-foam-mattress',
    name: 'Luxury Memory Foam Mattress',
    sku: 'IF-MAT-102',
    brand: 'Ivory Sleep',
    sinhalaSubtitle: 'මෙමරි ෆෝම් සුඛෝපභෝගී මෙට්ටය',
    mainCategory: 'Mattresses',
    subCategory: 'Mattresses',
    price: 115000,
    isDemoPrice: true,
    image: '/images/product-mattress-foam.webp',
    gallery: ['/images/product-mattress-foam.webp', '/images/cat-mattress.webp', '/images/card-bedroom.webp'],
    shortDescription:
      'Multi-layer cooling gel memory foam mattress that contours gently to pressure points while maintaining cool airflow.',
    description:
      'Combines an open-cell cooling memory foam comfort layer with a resilient transition base, finished in softly quilted jacquard fabric.',
    woodOrMaterial: 'Cooling Gel Memory Foam & Jacquard Knit',
    finishOptions: ['King (72" × 78")', 'Queen (60" × 75")'],
    dimensions: '72" × 78" × 11" (Standard King)',
    specs: [
      { label: 'Firmness', value: 'Plush-Medium Contouring' },
      { label: 'Cooling', value: 'Open-Cell Gel Infused Foam' },
      { label: 'Height', value: '11 Inches (28 cm)' },
    ],
    badge: 'Pressure Relief',
  },

  // ELECTRICAL ITEMS & HOME APPLIANCES — INNOVEX
  {
    id: 'innovex-washing-machine-65kg',
    name: 'Semi Automatic Top Load Washing Machine (6.5Kg)',
    sku: 'WMDSAN65PMR',
    brand: 'Innovex',
    sinhalaSubtitle: 'ඉනොවෙක්ස් 6.5Kg රෙදි සෝදන යන්ත්‍රය',
    mainCategory: 'Electrical & Home Appliances',
    subCategory: 'Electrical & Home Appliances',
    electricalCategory: 'Washing Machines',
    price: 60250,
    isDemoPrice: false,
    image: '/images/product-washing-machine.webp',
    gallery: [
      '/images/product-washing-machine.webp',
      '/images/cat-electrical.webp',
    ],
    shortDescription:
      'Innovex 6.5Kg Dream Wash semi-automatic top-load twin-tub washing machine with rust-proof body and dual waterfall wash.',
    description:
      'Built for reliability and low power consumption, this Innovex 6.5Kg semi-automatic washing machine features a rust-proof polymer cabinet, multi-pulsator superior wash action, and rapid spin-dry tub.',
    woodOrMaterial: 'Rust-Proof Polymer Body',
    finishOptions: ['Maroon & Ivory (6.5Kg)'],
    dimensions: '6.5 Kg Wash Capacity | Twin-Tub Top Load',
    specs: [
      { label: 'Brand', value: 'Innovex' },
      { label: 'SKU / Model', value: 'WMDSAN65PMR' },
      { label: 'Capacity', value: '6.5 Kg Semi-Automatic' },
      { label: 'Design', value: 'Rust-Proof Body · Dual Waterfall Pulsator' },
    ],
    badge: 'Innovex',
  },
  {
    id: 'innovex-rice-cooker-18l-1810',
    name: 'Rice Cooker (1.8L)',
    sku: 'IRC1810',
    brand: 'Innovex',
    sinhalaSubtitle: 'ඉනොවෙක්ස් 1.8L බත් පිසින යන්ත්‍රය',
    mainCategory: 'Electrical & Home Appliances',
    subCategory: 'Electrical & Home Appliances',
    electricalCategory: 'Kitchen Appliances',
    price: 9290,
    isDemoPrice: false,
    image: '/images/product-rice-cooker.webp',
    gallery: [
      '/images/product-rice-cooker.webp',
      '/images/cat-electrical.webp',
    ],
    shortDescription:
      'Innovex 1.8L electric rice cooker with transparent glass steamer lid, non-stick inner pot and automatic keep-warm function.',
    description:
      'Family-sized 1.8-litre Innovex rice cooker featuring an included steamer tray, heat-resistant glass lid, durable non-stick inner bowl and automatic cook/warm switching.',
    woodOrMaterial: 'Stainless Accent & Non-Stick Inner Pot',
    finishOptions: ['Champagne Gold & Black (1.8L)'],
    dimensions: '1.8 Litre Capacity | With Steamer Tray',
    specs: [
      { label: 'Brand', value: 'Innovex' },
      { label: 'SKU / Model', value: 'IRC1810' },
      { label: 'Capacity', value: '1.8L (Family Size)' },
      { label: 'Functions', value: 'Cook, Steam & Auto Keep-Warm' },
    ],
    badge: 'Innovex',
  },
  {
    id: 'innovex-rice-cooker-1l-ibrc001',
    name: 'Rice Cooker (1L)',
    sku: 'IBRC001',
    brand: 'Innovex',
    sinhalaSubtitle: 'ඉනොවෙක්ස් 1L බත් පිසින යන්ත්‍රය',
    mainCategory: 'Electrical & Home Appliances',
    subCategory: 'Electrical & Home Appliances',
    electricalCategory: 'Kitchen Appliances',
    price: 8090,
    isDemoPrice: false,
    image: '/images/product-rice-cooker.webp',
    gallery: [
      '/images/product-rice-cooker.webp',
      '/images/cat-electrical.webp',
    ],
    shortDescription:
      'Compact 1.0L Innovex rice cooker with tempered glass lid, cool-touch handles and automatic keep-warm indicator.',
    description:
      'Ideal for small families and everyday quick meals, designed with energy-efficient heating plate and easy-to-clean removable non-stick pot.',
    woodOrMaterial: 'Powder-Coated Steel & Non-Stick Pot',
    finishOptions: ['Sage / Champagne (1L)'],
    dimensions: '1.0 Litre Capacity',
    specs: [
      { label: 'Brand', value: 'Innovex' },
      { label: 'SKU / Model', value: 'IBRC001' },
      { label: 'Capacity', value: '1.0L Compact' },
      { label: 'Lid', value: 'Tempered Glass Lid' },
    ],
    badge: 'Innovex',
  },
  {
    id: 'innovex-rice-cooker-18l-1811',
    name: 'Rice Cooker (1.8L) Matte Black',
    sku: 'IRC1811',
    brand: 'Innovex',
    sinhalaSubtitle: 'ඉනොවෙක්ස් 1.8L මැට් බ්ලැක් බත් පිසින යන්ත්‍රය',
    mainCategory: 'Electrical & Home Appliances',
    subCategory: 'Electrical & Home Appliances',
    electricalCategory: 'Kitchen Appliances',
    price: 8890,
    isDemoPrice: false,
    image: '/images/product-rice-cooker.webp',
    gallery: [
      '/images/product-rice-cooker.webp',
      '/images/cat-electrical.webp',
    ],
    shortDescription:
      'Sleek matte-black Innovex 1.8L rice cooker with single-touch switch, glass lid and non-stick aluminum inner pan.',
    description:
      'Modern matte black finish for contemporary kitchens, offering rapid even heating and dependable automatic warm-holding.',
    woodOrMaterial: 'Matte Steel Housing & Non-Stick Pot',
    finishOptions: ['Matte Black (1.8L)'],
    dimensions: '1.8 Litre Capacity',
    specs: [
      { label: 'Brand', value: 'Innovex' },
      { label: 'SKU / Model', value: 'IRC1811' },
      { label: 'Capacity', value: '1.8L' },
      { label: 'Features', value: 'One-Touch Cook & Keep Warm' },
    ],
    badge: 'Innovex',
  },
  {
    id: 'innovex-rice-cooker-15l-159',
    name: 'Rice Cooker (1.5L) with Steamer',
    sku: 'IRC159',
    brand: 'Innovex',
    sinhalaSubtitle: 'ඉනොවෙක්ස් 1.5L ස්ටීමර් බත් පිසින යන්ත්‍රය',
    mainCategory: 'Electrical & Home Appliances',
    subCategory: 'Electrical & Home Appliances',
    electricalCategory: 'Kitchen Appliances',
    price: 8190,
    isDemoPrice: false,
    image: '/images/cat-electrical.webp',
    gallery: [
      '/images/cat-electrical.webp',
      '/images/product-rice-cooker.webp',
    ],
    shortDescription:
      'Versatile 1.5L Innovex rice cooker paired with a stainless steel upper steamer compartment for healthy daily cooking.',
    description:
      'Cook rice and steam vegetables simultaneously with this efficient 1.5L Innovex cooker featuring stainless steel steamer tray and automatic thermal protection.',
    woodOrMaterial: 'Stainless Steamer & Non-Stick Inner Pot',
    finishOptions: ['Deep Navy / Stainless (1.5L)'],
    dimensions: '1.5 Litre Capacity | Stainless Steamer',
    specs: [
      { label: 'Brand', value: 'Innovex' },
      { label: 'SKU / Model', value: 'IRC159' },
      { label: 'Capacity', value: '1.5L + Upper Steamer' },
      { label: 'Safety', value: 'Thermal Fuse Protection' },
    ],
    badge: 'Innovex',
  },
  {
    id: 'innovex-kitchen-combo',
    name: 'Innovex Blender & Electric Kettle Set',
    sku: 'IKT-BLD-220',
    brand: 'Innovex',
    sinhalaSubtitle: 'ඉනොවෙක්ස් බ්ලෙන්ඩර් සහ කේතල් කට්ටලය',
    mainCategory: 'Electrical & Home Appliances',
    subCategory: 'Electrical & Home Appliances',
    electricalCategory: 'Home Appliances',
    price: 16500,
    isDemoPrice: true,
    image: '/images/cat-electrical.webp',
    gallery: [
      '/images/cat-electrical.webp',
      '/images/product-rice-cooker.webp',
    ],
    shortDescription:
      'Everyday Innovex kitchen appliance pair featuring a high-torque glass-jar blender and rapid-boil stainless electric kettle.',
    description:
      'Practical kitchen essentials backed by Innovex reliability — ideal for newlyweds, home upgrades and daily Sri Lankan cooking.',
    woodOrMaterial: 'Brushed Stainless Steel & Borosilicate Glass',
    finishOptions: ['Brushed Steel & Ivory'],
    dimensions: '1.5L Blender Jar + 1.7L Rapid Kettle',
    specs: [
      { label: 'Brand', value: 'Innovex' },
      { label: 'SKU / Model', value: 'IKT-BLD-220' },
      { label: 'Category', value: 'Home & Kitchen Appliances' },
      { label: 'Power', value: '230V / 50Hz Sri Lanka Standard' },
    ],
    badge: 'Innovex',
  },

  // POWER TOOLS — HUMHON, SMT & WIPRO
  {
    id: 'humhon-cordless-drill',
    name: 'Humhon 20V Brushless Cordless Drill',
    sku: 'HM-CD20B',
    brand: 'Humhon',
    sinhalaSubtitle: 'හම්හොන් රැහැන් රහිත ඩ්‍රිල් යන්ත්‍රය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Cordless Tools',
    price: 28500,
    isDemoPrice: true,
    image: '/images/tool-drill.webp',
    gallery: ['/images/tool-drill.webp', '/images/cat-powertools.webp'],
    shortDescription:
      'Humhon brushless 20V cordless drill/driver engineered for joinery, cabinetry installation and hardwood fastening.',
    description:
      'Balanced for all-day workshop control with a 21-stage torque clutch, all-metal keyless chuck and dual lithium-ion battery packs.',
    woodOrMaterial: 'Brushless Motor & Alloy Chuck',
    dimensions: '20V Max | 65 Nm Torque | 1.4 kg',
    specs: [
      { label: 'Brand', value: 'Humhon' },
      { label: 'SKU / Model', value: 'HM-CD20B' },
      { label: 'Voltage', value: '20V Brushless Lithium-Ion' },
      { label: 'Max Torque', value: '65 Nm (21+1 Clutch)' },
    ],
    badge: 'Humhon',
  },
  {
    id: 'smt-orbital-sander',
    name: 'SMT Variable-Speed Wood Sander',
    sku: 'SMT-OS350',
    brand: 'SMT',
    sinhalaSubtitle: 'SMT විදුලි ලී සැන්ඩර් යන්ත්‍රය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Sanding & Finishing',
    price: 24500,
    isDemoPrice: true,
    image: '/images/tool-sander-saw.webp',
    gallery: ['/images/tool-sander-saw.webp', '/images/cat-powertools.webp'],
    shortDescription:
      'SMT random orbital wood sander with low-vibration grip and dust extraction for smooth furniture finishing.',
    description:
      'Designed for swirl-free surface preparation on mahogany, teak and fine timber prior to oiling or lacquer finishing.',
    woodOrMaterial: 'Die-Cast Aluminum Base & Soft-Grip Housing',
    dimensions: '125mm Pad | 350W | 6-Speed Control',
    specs: [
      { label: 'Brand', value: 'SMT' },
      { label: 'SKU / Model', value: 'SMT-OS350' },
      { label: 'Power Input', value: '350W Precision Motor' },
      { label: 'Speed Range', value: '6,000 – 12,000 OPM' },
    ],
    badge: 'SMT',
  },
  {
    id: 'wipro-circular-saw',
    name: 'Wipro 185mm Heavy-Duty Circular Saw',
    sku: 'WP-CS185',
    brand: 'Wipro',
    sinhalaSubtitle: 'විප්‍රෝ රවුම් කියත (185mm)',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Cutting Tools',
    price: 42000,
    isDemoPrice: true,
    image: '/images/tool-sander-saw.webp',
    gallery: ['/images/tool-sander-saw.webp', '/images/cat-powertools.webp'],
    shortDescription:
      'Wipro heavy-duty 185mm circular saw with bevel scale and fine-tooth carbide blade for clean hardwood cuts.',
    description:
      'Delivers clean, splinter-free rip and crosscuts through dense Sri Lankan hardwoods including teak, jak and seasoned mahogany.',
    woodOrMaterial: 'Cast Base & 40T Carbide Blade',
    dimensions: '185mm Blade | 1,600W | 64mm Cut Depth',
    specs: [
      { label: 'Brand', value: 'Wipro' },
      { label: 'SKU / Model', value: 'WP-CS185' },
      { label: 'Motor Power', value: '1,600W High-Torque' },
      { label: 'Blade Diameter', value: '185mm (40-Tooth Timber)' },
    ],
    badge: 'Wipro',
  },
  {
    id: 'humhon-woodworking-router',
    name: 'Humhon Plunge Woodworking Router',
    sku: 'HM-RT1400',
    brand: 'Humhon',
    sinhalaSubtitle: 'හම්හොන් ලී කැටයම් රවුටර් යන්ත්‍රය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Woodworking Tools',
    price: 38500,
    isDemoPrice: true,
    image: '/images/cat-powertools.webp',
    gallery: ['/images/cat-powertools.webp', '/images/tool-drill.webp'],
    shortDescription:
      'Humhon dual-base plunge woodworking router with micro-depth adjustment for moldings, fluting and mortises.',
    description:
      'Built for furniture makers and joiners executing crisp fluted door panels, edge profiles and precision mortise joints.',
    woodOrMaterial: 'Machined Aluminum Base & Brass Turret',
    dimensions: '1,400W | 8mm & 12mm Collets',
    specs: [
      { label: 'Brand', value: 'Humhon' },
      { label: 'SKU / Model', value: 'HM-RT1400' },
      { label: 'Motor Power', value: '1,400W Soft-Start Electronic' },
      { label: 'Speed Range', value: '10,000 – 24,000 RPM Variable' },
    ],
    badge: 'Humhon',
  },
  {
    id: 'smt-drill-fastening-kit',
    name: 'SMT & Wipro Workshop Drill Accessory Kit',
    sku: 'SMT-AK48',
    brand: 'SMT',
    sinhalaSubtitle: 'SMT වඩු වැඩ උපාංග කට්ටලය',
    mainCategory: 'Power Tools',
    subCategory: 'Power Tools',
    powerToolCategory: 'Workshop Accessories',
    price: 18500,
    isDemoPrice: true,
    image: '/images/tool-drill.webp',
    gallery: ['/images/tool-drill.webp', '/images/craft-grain.webp'],
    shortDescription:
      'Curated 48-piece brad-point hardwood drill bit, countersink and fastening kit for furniture workshops.',
    description:
      'Everything a professional cabinetmaker requires for clean doweling, concealed hinge boring and precision hardwood fastening.',
    woodOrMaterial: 'HSS-G Ground Steel & Carry Case',
    dimensions: '48-Piece Curated Set',
    specs: [
      { label: 'Brand', value: 'SMT' },
      { label: 'SKU / Model', value: 'SMT-AK48' },
      { label: 'Drill Bits', value: 'Brad-Point Hardwood 3mm – 12mm' },
      { label: 'Extras', value: 'Forstner Hinge Bits & Depth Collars' },
    ],
    badge: 'SMT',
  },
];

export const ROOM_PACKAGES: RoomPackage[] = [
  {
    id: 'heritage-bedroom',
    name: 'The Heritage Bedroom Package',
    category: 'Complete Bedroom Packages',
    tagline: 'A serene master suite anchored by solid seasoned hardwood',
    priceLabel: 'From Rs. 545,000',
    isDemoPrice: true,
    image: '/images/card-bedroom.webp',
    description:
      'Thoughtfully proportioned for master bedrooms, uniting Ivory Furnitures craftsmanship with tailored sleep comfort.',
    includes: [
      'King size hand-carved solid wood bed',
      'Two matching bedside tables with brass pulls',
      'Three-door solid timber or Piyestra melamine wardrobe',
      'Dressing table with framed mirror & upholstered stool',
      'Premium Orthopedic King Mattress',
    ],
    recommendedTimber: ['Seasoned Mahogany', 'Grade-A Teak', 'Piyestra Melamine'],
    leadTime: '4–6 weeks bespoke finishing',
  },
  {
    id: 'signature-living',
    name: 'The Signature Living Room Package',
    category: 'Complete Living Room Packages',
    tagline: 'Architectural seating and warm timber presence',
    priceLabel: 'From Rs. 695,000',
    isDemoPrice: true,
    image: '/images/card-living.webp',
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
    priceLabel: 'From Rs. 560,000',
    isDemoPrice: true,
    image: '/images/space-dining.webp',
    description:
      'Pairs our signature solid teak eight-seater dining table with matching sideboard storage for effortless entertaining.',
    includes: [
      'Eight-seater solid teak dining table',
      'Eight ergonomically curved dining chairs',
      'Solid wood or Piyestra sideboard credenza',
    ],
    recommendedTimber: ['Grade-A Teak', 'Solid Mahogany'],
    leadTime: '4–6 weeks',
  },
  {
    id: 'newly-married-home',
    name: 'The Dewadda Newly Married Couple Package',
    category: 'Newly Married Couple Packages',
    tagline: 'An effortless, cohesive beginning for your new home',
    priceLabel: 'From Rs. 1,180,000',
    isDemoPrice: true,
    image: '/images/space-storage.webp',
    description:
      'Our signature Dewadda ensemble coordinating your master bedroom, living room, dining space and essential Innovex home appliances.',
    includes: [
      'Master King Bed, 2 Bedside Tables & Wardrobe',
      'Luxury Memory Foam King Mattress',
      '3+2 Contemporary Sofa Set & Coffee Table',
      'Six-Seater Solid Wood Dining Table & Chairs',
      'Solid Wood TV Console + Optional Innovex Appliance Add-On',
    ],
    recommendedTimber: ['Seasoned Mahogany', 'Plantation Teak'],
    leadTime: '6–8 weeks coordinated delivery',
  },
  {
    id: 'complete-home',
    name: 'The Complete Home Package',
    category: 'Complete House Furniture Packages',
    tagline: 'A unified furniture & appliance package across every room',
    priceLabel: 'Custom Quotation',
    image: '/images/card-interior.webp',
    description:
      'Designed with homeowners to furnish multi-bedroom residences with consistent wood tones, Piyestra/Kingstar storage and Innovex appliances.',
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
    name: 'Villa & Boutique Hotel Package',
    category: 'Luxury Villa & Hotel Packages',
    tagline: 'Commercial-grade heritage craft for Sri Lankan hospitality',
    priceLabel: 'Custom Project Quotation',
    image: '/images/hotel-villa.webp',
    description:
      'End-to-end furniture manufacturing and timber interior execution for boutique hotels, hill-country bungalows and villas.',
    includes: [
      'Guest suite beds, wardrobes, desks & luggage benches',
      'Lobby, verandah & restaurant custom teak furniture',
      'Hotel-grade mattresses',
      'Carved reception counters, doors & decorative partitions',
    ],
    recommendedTimber: ['Plantation Teak', 'Seasoned Mahogany', 'Woven Cane'],
    leadTime: 'Tailored to project schedule',
  },
  {
    id: 'custom-interior-package',
    name: 'Bespoke Workshop & Interior Package',
    category: 'Custom Interior Packages',
    tagline: 'Walls, staircases, pantry cupboards and doors shaped in timber',
    priceLabel: 'Custom Quotation',
    image: '/images/interior-custom.webp',
    description:
      'Complete custom woodwork fabricated at our Malpana, Kengalle workshop and installed with precision.',
    includes: [
      'Wooden wall paneling & ceiling treatments',
      'Custom pantry cupboards & wardrobe joinery',
      'Solid timber staircases & handrails',
      'Hand-carved entrance doors & decorative partitions',
    ],
    recommendedTimber: ['Teak', 'Solid Mahogany', 'Melamine'],
    leadTime: 'Site measurement & phased installation',
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'gal-1',
    title: 'Kandy Residence Living Hall',
    location: 'Kengalle, Kandy — Private Residence',
    category: 'Living Rooms',
    image: '/images/card-living.webp',
    gallery: ['/images/card-living.webp', '/images/product-accent-chair.webp', '/images/product-console.webp'],
    aspect: 'wide',
    framed: true,
    description:
      'Contemporary tropical living room anchored by custom mahogany seating, slatted TV console and warm natural light.',
    materials: 'Seasoned Mahogany, Warm Ivory Linen, Natural Timber Finish',
  },
  {
    id: 'gal-2',
    title: 'Kandyan Heritage Master Suite',
    location: 'Kandy — Hill Country Home',
    category: 'Bedrooms',
    image: '/images/card-bedroom.webp',
    gallery: ['/images/card-bedroom.webp', '/images/craft-detail.webp', '/images/product-melamine-wardrobe.webp'],
    aspect: 'tall',
    description:
      'Hand-carved solid mahogany king bed and bespoke bedside cabinetry crafted by Ivory Furnitures and Wood Workers.',
    materials: 'Solid Mahogany, Hand-Chiseled Relief, Organic Ivory Linen',
  },
  {
    id: 'gal-3',
    title: 'Fluted Teak Staircase & Atrium',
    location: 'Central Province — Architectural Residence',
    category: 'Custom Interiors',
    image: '/images/card-interior.webp',
    gallery: ['/images/card-interior.webp', '/images/interior-custom.webp', '/images/craft-grain.webp'],
    aspect: 'tall',
    framed: true,
    description:
      'Floor-to-ceiling fluted teak wall paneling paired with a sculpted custom mahogany staircase.',
    materials: 'Plantation Teak, Solid Mahogany, Natural Oil Finish',
  },
  {
    id: 'gal-4',
    title: 'Eight-Seater Modern Ceylon Dining',
    location: 'Kandy — Family Residence',
    category: 'Dining Rooms',
    image: '/images/space-dining.webp',
    gallery: ['/images/space-dining.webp', '/images/space-storage.webp', '/images/craft-grain.webp'],
    aspect: 'square',
    description:
      'Wide-plank teak dining table with gently curved chairs designed for long family gatherings.',
    materials: 'Grade-A Teak, Natural Satin Oil, Cream Linen',
  },
  {
    id: 'gal-5',
    title: 'Carved Entrance Doors & Pantry',
    location: 'Malpana — Custom Woodwork',
    category: 'Custom Interiors',
    image: '/images/interior-custom.webp',
    gallery: ['/images/interior-custom.webp', '/images/card-interior.webp', '/images/craft-hands.webp'],
    aspect: 'wide',
    description:
      'Bespoke carved mahogany double entrance doors, decorative timber screen partition and custom pantry cabinetry.',
    materials: 'Solid Mahogany, Fluted Teak, Brushed Brass',
  },
  {
    id: 'gal-6',
    title: 'Hill-Country Villa Verandah',
    location: 'Central Highlands — Hospitality Project',
    category: 'Hotels & Villas',
    image: '/images/hotel-villa.webp',
    gallery: ['/images/hotel-villa.webp', '/images/space-outdoor.webp', '/images/product-accent-chair.webp'],
    aspect: 'square',
    framed: true,
    description:
      'Custom teak and woven cane verandah lounge furniture overlooking misty hill-country gardens.',
    materials: 'Weather-Treated Teak, Hand-Woven Cane, Outdoor Linen',
  },
  {
    id: 'gal-7',
    title: 'Ivory Furnitures Artisan Relief Carving',
    location: 'Malpana, Kengalle — Workshop',
    category: 'Heritage Furniture',
    image: '/images/craft-detail.webp',
    gallery: ['/images/craft-detail.webp', '/images/craft-hands.webp', '/images/craft-grain.webp'],
    aspect: 'square',
    description:
      'Close study of traditional palapethi lotus petals and flowing foliage hand-carved into aged hardwood.',
    materials: 'Seasoned Hardwood, Traditional Hand Chisels',
  },
  {
    id: 'gal-8',
    title: 'Executive Private Study & Melamine Storage',
    location: 'Kandy — Home Office',
    category: 'Heritage Furniture',
    image: '/images/space-office.webp',
    gallery: ['/images/space-office.webp', '/images/product-melamine-wardrobe.webp', '/images/space-storage.webp'],
    aspect: 'tall',
    description:
      'Custom solid mahogany executive desk paired with sleek storage shelving.',
    materials: 'Solid Mahogany, Piyestra / Kingstar Melamine, Brass Pulls',
  },
  {
    id: 'gal-9',
    title: 'Tropical Courtyard Teak Lounge',
    location: 'Kengalle — Garden Villa',
    category: 'Hotels & Villas',
    image: '/images/space-outdoor.webp',
    gallery: ['/images/space-outdoor.webp', '/images/hotel-villa.webp', '/images/card-living.webp'],
    aspect: 'wide',
    description:
      'Sunlit outdoor verandah ensemble crafted from high-oil solid teak and weather-resistant cushions.',
    materials: 'Plantation Teak, Weather-Resistant Linen',
  },
];

export const CRAFT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Timber Selection & Seasoning',
    sinhala: 'දැව තේරීම',
    description:
      'Responsibly sourced Sri Lankan mahogany, teak and local hardwoods are carefully graded and seasoned for lasting strength.',
  },
  {
    step: '02',
    title: 'Custom Measurements & Design',
    sinhala: 'සැලසුම් නිර්මාණය',
    description:
      'Whether from our showroom range or your own uploaded reference photo, every customized order is proportioned precisely to your space.',
  },
  {
    step: '03',
    title: 'Traditional Joinery & Hand Carving',
    sinhala: 'අත් කැටයම් ශිල්පය',
    description:
      'Executed at our Malpana, Kengalle workshop (Property Mark: TD 1037Y) using strong mortise-and-tenon joinery and skilled woodcraft.',
  },
  {
    step: '04',
    title: 'Fine Sanding & Satin Finishing',
    sinhala: 'නිමාව සහ ඔප දැමීම',
    description:
      'Progressive sanding and protective finishes reveal the rich natural beauty of the grain for years of everyday living.',
  },
  {
    step: '05',
    title: 'Careful Delivery & Placement',
    sinhala: 'නිවහනට පිළිගැන්වීම',
    description:
      'Delivered and set up with care by our own team, backed by friendly after-sales service from Ivory Furnitures and Wood Workers.',
  },
];

export const CONTACT_DETAILS = {
  isPlaceholder: false,
  businessName: 'Ivory Furnitures and Wood Workers',
  brandName: 'Dewadda by Ivory Furnitures and Wood Workers',
  phoneDisplay: '+948149097 · +94 74 346 2406 · +94 71 218 9014 · +94 77 440 2630',
  phones: [
    '+948149097',
    '+94 74 346 2406',
    '+94 71 218 9014',
    '+94 77 440 2630',
  ],
  phoneHref: 'tel:+94712189014',
  whatsappNumber: '94712189014',
  whatsappDisplay: '+94 71 218 9014',
  email: 'bnalaka017@gmail.com',
  showroomAddress: 'No: 34, 11th Milepost, Malpana, Kengalle, Sri Lanka',
  workshopAddress: 'No: 67, Ahaspokuna Mawatha, Malpana, Kengalle, Sri Lanka',
  regNumbers: ['C.P.C./D.S./K/4385', 'C.P.C./D.S./K/5879'],
  propertyMark: 'TD 1037Y',
  googleProfileUrl: 'https://share.google/gqGWA8gZx3sDqnZRL',
  paymentMethods: ['Visa', 'Mastercard'],
  hours: [
    { days: 'Monday – Saturday', time: '8:30 AM – 7:00 PM' },
    { days: 'Sunday', time: '9:00 AM – 6:00 PM' },
  ],
};
