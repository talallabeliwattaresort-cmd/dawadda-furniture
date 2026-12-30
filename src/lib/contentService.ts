import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import {
  COLLECTIONS,
  CONTACT_DETAILS,
  CRAFT_JOURNEY_STEPS,
  GALLERY_PROJECTS,
  HERO_SLIDES,
  MAIN_CATEGORIES,
  PRODUCTS,
  ROOM_PACKAGES,
  SPACES,
  type CollectionItem,
  type GalleryProject,
  type HeroSlide,
  type Product,
  type RoomPackage,
  type SpaceItem,
} from '../data/kadallaData';

export interface MainCategoryItem {
  id: string;
  title: string;
  sinhala: string;
  description: string;
  image: string;
  link: string;
  count: string;
}

export interface CraftJourneyStep {
  step: string;
  title: string;
  sinhala: string;
  description: string;
}

export interface ContactDetailsData {
  isPlaceholder: boolean;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  showroomAddress: string;
  hours: { days: string; time: string }[];
}

export interface SiteTextData {
  heroSlides: HeroSlide[];
  mainCategories: MainCategoryItem[];
  spaces: SpaceItem[];
  collections: CollectionItem[];
  customInteriors: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    image: string;
    capabilities: string[];
    ctaLabel: string;
  };
  craftsmanship: {
    sinhala: string;
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    quote: string;
    handsImage: string;
    detailImage: string;
    grainImage: string;
  };
  about: {
    sinhala: string;
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    storyParagraph1: string;
    storyParagraph2: string;
    heroImage: string;
    philosophyTitle: string;
    philosophyBody: string;
    craftTitle: string;
    craftBody: string;
    journeySteps: CraftJourneyStep[];
  };
  contact: ContactDetailsData;
  footer: {
    description: string;
    sinhalaLine: string;
    heritagePhrase: string;
  };
}

export interface FullSiteContent {
  siteText: SiteTextData;
  products: Product[];
  packages: RoomPackage[];
  gallery: GalleryProject[];
}

export const DEFAULT_SITE_CONTENT: FullSiteContent = {
  siteText: {
    heroSlides: HERO_SLIDES,
    mainCategories: MAIN_CATEGORIES,
    spaces: SPACES,
    collections: COLLECTIONS,
    customInteriors: {
      eyebrow: 'Bespoke Interior Architecture',
      headingLine1: 'SPACES WITH',
      headingLine2: 'A SOUL OF THEIR OWN.',
      description:
        'Beyond individual furniture, KADALLA partners with homeowners, architects and boutique hospitality developers to shape complete wooden interiors — uniting Sri Lankan heritage joinery with calm contemporary architecture.',
      image: '/images/interior-custom.jpg',
      capabilities: [
        'Wooden Wall Paneling',
        'Custom Cabinetry',
        'Luxury Pantry Cupboards',
        'Wooden Staircases',
        'Decorative Partitions',
        'Hotel & Villa Interiors',
        'Custom Carved Wooden Doors',
      ],
      ctaLabel: 'Discover Interior Solutions',
    },
    craftsmanship: {
      sinhala: 'අපේ උරුමය. අපේ නිර්මාණය.',
      eyebrow: 'The Kandyan Heritage Studio',
      headingLine1: 'CARVED BY HAND.',
      headingLine2: 'ROOTED IN CEYLON.',
      description:
        'Inspired by the timeless timber artistry of Embekke Devalaya — flowing liyawela vines, liyapatha foliage and palapethi lotus borders — our craftsmen honor traditional Sri Lankan woodcraft with modern restraint.',
      quote:
        '“Every curve in timber remembers the patience of the hand that shaped it.”',
      handsImage: '/images/craft-hands.jpg',
      detailImage: '/images/craft-detail.jpg',
      grainImage: '/images/craft-grain.jpg',
    },
    about: {
      sinhala: 'අපේ උරුමය. අපේ නිර්මාණය.',
      eyebrow: 'Our Story',
      headingLine1: 'Crafted in Sri Lanka.',
      headingLine2: 'Made to Belong.',
      storyParagraph1:
        'KADALLA is a contemporary Sri Lankan furniture and interior house born from a quiet admiration for traditional island woodcraft and the warmth of natural hardwood. This brand story copy is thoughtfully structured as replaceable placeholder narrative ready for your official company background.',
      storyParagraph2:
        'From hand-carved Kandyan heirloom beds to serene modern teak dining tables, restorative sleep systems and the precision tools trusted by master carpenters, every facet of KADALLA honors material honesty and enduring design.',
      heroImage: '/images/hero-living.jpg',
      philosophyTitle: 'Quiet Luxury Over Passing Trends',
      philosophyBody:
        'We believe furniture should never feel disposable. A dining table gathers generations of conversation; a carved mahogany bed becomes part of a family’s memory. Our design approach favors calm proportions, breathable natural materials and fine joinery that grows more distinguished with age.',
      craftTitle: 'Honoring Embekke & Kandyan Woodcraft',
      craftBody:
        'Drawing inspiration from the rhythmic elegance of Kandyan wooden pillars, liyawela vine carvings and palapethi lotus borders, we translate Sri Lankan heritage into refined contemporary living without ever slipping into cliché.',
      journeySteps: CRAFT_JOURNEY_STEPS,
    },
    contact: CONTACT_DETAILS,
    footer: {
      description:
        'A contemporary Sri Lankan furniture house rooted in Kandyan timber craftsmanship — creating heirloom wooden furniture, bespoke architectural interiors, restorative mattresses and precision woodworking tools.',
      sinhalaLine: 'ගෘහයකට අලංකාරය · අපේ උරුමය. අපේ නිර්මාණය.',
      heritagePhrase: 'Crafted with the spirit of Sri Lanka.',
    },
  },
  products: PRODUCTS,
  packages: ROOM_PACKAGES,
  gallery: GALLERY_PROJECTS,
};

const COLLECTION_NAME = 'kadalla_cms';
const LOCAL_CACHE_KEY = 'kadalla_cms_content_v1';

function readLocalContent(): Partial<FullSiteContent> | null {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Partial<FullSiteContent>) : null;
  } catch {
    return null;
  }
}

function writeLocalContent(content: FullSiteContent) {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(content));
  } catch {
    // ignore storage quota errors
  }
}

export async function loadSiteContent(): Promise<{
  content: FullSiteContent;
  source: 'firestore' | 'local' | 'default';
}> {
  if (isFirebaseConfigured && db) {
    try {
      const [textSnap, catSnap, pkgSnap, galSnap] = await Promise.all([
        getDoc(doc(db, COLLECTION_NAME, 'site_text')),
        getDoc(doc(db, COLLECTION_NAME, 'catalogue')),
        getDoc(doc(db, COLLECTION_NAME, 'packages')),
        getDoc(doc(db, COLLECTION_NAME, 'gallery')),
      ]);

      const merged: FullSiteContent = {
        siteText: textSnap.exists()
          ? { ...DEFAULT_SITE_CONTENT.siteText, ...(textSnap.data() as Partial<SiteTextData>) }
          : DEFAULT_SITE_CONTENT.siteText,
        products: catSnap.exists() && Array.isArray(catSnap.data().items)
          ? (catSnap.data().items as Product[])
          : DEFAULT_SITE_CONTENT.products,
        packages: pkgSnap.exists() && Array.isArray(pkgSnap.data().items)
          ? (pkgSnap.data().items as RoomPackage[])
          : DEFAULT_SITE_CONTENT.packages,
        gallery: galSnap.exists() && Array.isArray(galSnap.data().items)
          ? (galSnap.data().items as GalleryProject[])
          : DEFAULT_SITE_CONTENT.gallery,
      };

      writeLocalContent(merged);
      return { content: merged, source: 'firestore' };
    } catch (err) {
      console.warn('Firestore read failed, falling back to local cache:', err);
    }
  }

  const cached = readLocalContent();
  if (cached) {
    return {
      content: {
        siteText: {
          ...DEFAULT_SITE_CONTENT.siteText,
          ...(cached.siteText ?? {}),
        },
        products: cached.products ?? DEFAULT_SITE_CONTENT.products,
        packages: cached.packages ?? DEFAULT_SITE_CONTENT.packages,
        gallery: cached.gallery ?? DEFAULT_SITE_CONTENT.gallery,
      },
      source: 'local',
    };
  }

  return { content: DEFAULT_SITE_CONTENT, source: 'default' };
}

export type ContentSectionKey = 'site_text' | 'catalogue' | 'packages' | 'gallery';

export async function saveContentSection(
  section: ContentSectionKey,
  fullContent: FullSiteContent
): Promise<'firestore' | 'local'> {
  // Always persist locally for instant responsiveness
  writeLocalContent(fullContent);

  if (isFirebaseConfigured && db) {
    const updatedAt = new Date().toISOString();
    if (section === 'site_text') {
      await setDoc(
        doc(db, COLLECTION_NAME, 'site_text'),
        { ...fullContent.siteText, updatedAt },
        { merge: true }
      );
    } else if (section === 'catalogue') {
      await setDoc(doc(db, COLLECTION_NAME, 'catalogue'), {
        items: fullContent.products,
        updatedAt,
      });
    } else if (section === 'packages') {
      await setDoc(doc(db, COLLECTION_NAME, 'packages'), {
        items: fullContent.packages,
        updatedAt,
      });
    } else if (section === 'gallery') {
      await setDoc(doc(db, COLLECTION_NAME, 'gallery'), {
        items: fullContent.gallery,
        updatedAt,
      });
    }
    return 'firestore';
  }

  return 'local';
}

export async function seedAllContentToFirestore(
  content: FullSiteContent
): Promise<'firestore' | 'local'> {
  writeLocalContent(content);
  if (isFirebaseConfigured && db) {
    const updatedAt = new Date().toISOString();
    await Promise.all([
      setDoc(doc(db, COLLECTION_NAME, 'site_text'), { ...content.siteText, updatedAt }),
      setDoc(doc(db, COLLECTION_NAME, 'catalogue'), { items: content.products, updatedAt }),
      setDoc(doc(db, COLLECTION_NAME, 'packages'), { items: content.packages, updatedAt }),
      setDoc(doc(db, COLLECTION_NAME, 'gallery'), { items: content.gallery, updatedAt }),
    ]);
    return 'firestore';
  }
  return 'local';
}
