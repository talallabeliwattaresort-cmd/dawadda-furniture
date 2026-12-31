import { getFirebaseDb, isFirebaseConfigured } from './firebase';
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
  businessName: string;
  brandName: string;
  phoneDisplay: string;
  phones: string[];
  phoneHref: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  showroomAddress: string;
  workshopAddress: string;
  regNumbers: string[];
  propertyMark: string;
  googleProfileUrl: string;
  paymentMethods: string[];
  hours: { days: string; time: string }[];
}

export interface CompanySectionsData {
  introductionHeading: string;
  introductionBody: string;
  vision: string;
  mission: string;
  coFounderTitle: string;
  coFounderSubtitle: string;
  coFounderMessage: string;
  coFounderAuthor: string;
  coFounderRole: string;
  historyHeading: string;
  historyBody: string;
  careersHeading: string;
  careersBody: string;
  careerOpenings: { role: string; location: string; type: string }[];
}

export interface SiteTextData {
  heroSlides: HeroSlide[];
  mainCategories: MainCategoryItem[];
  spaces: SpaceItem[];
  collections: CollectionItem[];
  company: CompanySectionsData;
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
    company: {
      introductionHeading: 'Dewadda by Ivory Furnitures and Wood Workers',
      introductionBody:
        'Based in Malpana, Kengalle, Ivory Furnitures and Wood Workers specializes in the sales of all types of furniture items and the manufacturing and sales of customised orders — alongside Piyestra & Kingstar melamine furniture, Innovex electrical & home appliances, and Humhon, SMT & Wipro power tools.',
      vision:
        'To be a trusted leader in furniture solutions, recognised for quality, innovation and customer satisfaction.',
      mission:
        'To create and deliver stylish, durable and affordable furniture that enhances everyday living through quality craftsmanship and exceptional service.',
      coFounderTitle: 'Managing Partners / Co-Founder Message',
      coFounderSubtitle: 'A Note from the Leadership of Ivory Furnitures and Wood Workers',
      coFounderMessage:
        'Dedicated space reserved for the official Managing Partners & Co-Founder message. At Dewadda by Ivory Furnitures and Wood Workers, every piece that leaves our Malpana workshop and Kengalle showroom carries our commitment to honest timber, durable craftsmanship, and warm personal service for every Sri Lankan family. (Editable anytime from the Admin Panel.)',
      coFounderAuthor: 'Managing Partners & Co-Founders',
      coFounderRole: 'Ivory Furnitures and Wood Workers · Malpana, Kengalle',
      historyHeading: 'Our Heritage & Company History',
      historyBody:
        'Rooted in Malpana, Kengalle in the Central Province of Sri Lanka (Reg. Nos: C.P.C./D.S./K/4385 & C.P.C./D.S./K/5879 · Property Mark: TD 1037Y), Ivory Furnitures and Wood Workers was built on a passion for skilled woodworking and dependable home furnishing. From our workshop at Ahaspokuna Mawatha to our showroom at 11th Milepost, we have grown into a complete home destination offering solid timber furniture, Piyestra & Kingstar melamine collections, Innovex electrical appliances, and professional power tools. (Full company history timeline ready to expand via Admin Panel.)',
      careersHeading: 'Build Your Career With Our Workshop & Showroom Team',
      careersBody:
        'We welcome skilled carpenters, woodcarvers, furniture finishers, and friendly showroom sales executives in Kengalle and the Kandy district to grow with Ivory Furnitures and Wood Workers.',
      careerOpenings: [
        { role: 'Experienced Woodworker & Carpenter', location: 'Workshop — Malpana, Kengalle', type: 'Full-Time' },
        { role: 'Furniture Polisher & Finishing Specialist', location: 'Workshop — Malpana, Kengalle', type: 'Full-Time' },
        { role: 'Showroom Sales & Customer Consultant', location: 'Showroom — 11th Milepost, Kengalle', type: 'Full-Time' },
      ],
    },
    customInteriors: {
      eyebrow: 'Custom Manufacturing & Workshop Orders',
      headingLine1: 'CUSTOMISED ORDERS',
      headingLine2: 'MADE TO YOUR VISION.',
      description:
        'Beyond our showroom range, Ivory Furnitures and Wood Workers manufactures customised furniture and woodwork orders at our Malpana, Kengalle workshop — send us a photo and your requirements to receive a tailored quotation.',
      image: '/images/interior-custom.png',
      capabilities: [
        'Customised Furniture Orders',
        'Solid Wood Beds & Wardrobes',
        'Custom Pantry Cupboards',
        'Wooden Staircases & Doors',
        'Decorative Timber Partitions',
        'Piyestra & Kingstar Storage',
        'Home & Villa Furnishings',
      ],
      ctaLabel: 'Place a Custom Workshop Order',
    },
    craftsmanship: {
      sinhala: 'අපේ උරුමය. අපේ නිර්මාණය.',
      eyebrow: 'Malpana, Kengalle Workshop · Property Mark TD 1037Y',
      headingLine1: 'CARVED BY HAND.',
      headingLine2: 'CRAFTED IN KANDY.',
      description:
        'From hand-selected Sri Lankan mahogany and teak to precision finishing in our Malpana workshop, our woodworkers combine traditional Kandyan craftsmanship with everyday durability.',
      quote:
        '“Stylish, durable and affordable furniture crafted to enhance everyday living.”',
      handsImage: '/images/craft-hands.png',
      detailImage: '/images/craft-detail.png',
      grainImage: '/images/craft-grain.png',
    },
    about: {
      sinhala: 'අපේ උරුමය. අපේ නිර්මාණය.',
      eyebrow: 'Dewadda by Ivory Furnitures and Wood Workers',
      headingLine1: 'Quality Craftsmanship.',
      headingLine2: 'Exceptional Service.',
      storyParagraph1:
        'Dewadda by Ivory Furnitures and Wood Workers operates both a dedicated woodworking workshop (No: 67, Ahaspokuna Mawatha, Malpana, Kengalle) and a welcoming showroom (No: 34, 11th Milepost, Malpana, Kengalle), serving families and businesses across Kandy and Sri Lanka.',
      storyParagraph2:
        'We offer all types of solid wooden furniture, customised made-to-order manufacturing, Piyestra & Kingstar melamine furniture, Innovex electrical & home appliances, and Humhon, SMT & Wipro power tools — with Visa and Mastercard payments accepted.',
      heroImage: '/images/card-living.png',
      philosophyTitle: 'Our Vision',
      philosophyBody:
        'To be a trusted leader in furniture solutions, recognised for quality, innovation and customer satisfaction.',
      craftTitle: 'Our Mission',
      craftBody:
        'To create and deliver stylish, durable and affordable furniture that enhances everyday living through quality craftsmanship and exceptional service.',
      journeySteps: CRAFT_JOURNEY_STEPS,
    },
    contact: CONTACT_DETAILS,
    footer: {
      description:
        'Dewadda by Ivory Furnitures and Wood Workers — Sales of furniture items, manufacturing of customised orders, Piyestra & Kingstar melamine, Innovex appliances, and Humhon, SMT & Wipro power tools.',
      sinhalaLine: 'සියලුම ආකාරයේ ගෘහ භාණ්ඩ / ලී බඩු · දෑවැද්ද by Ivory Furniture',
      heritagePhrase: 'Malpana, Kengalle · Property Mark: TD 1037Y',
    },
  },
  products: PRODUCTS,
  packages: ROOM_PACKAGES,
  gallery: GALLERY_PROJECTS,
};

const COLLECTION_NAME = 'kadalla_cms';
const LOCAL_CACHE_KEY = 'dewadda_cms_content_v2';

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

function mergeSiteText(partial?: Partial<SiteTextData>): SiteTextData {
  if (!partial) return DEFAULT_SITE_CONTENT.siteText;
  return {
    ...DEFAULT_SITE_CONTENT.siteText,
    ...partial,
    company: {
      ...DEFAULT_SITE_CONTENT.siteText.company,
      ...(partial.company ?? {}),
    },
    contact: {
      ...DEFAULT_SITE_CONTENT.siteText.contact,
      ...(partial.contact ?? {}),
    },
    about: {
      ...DEFAULT_SITE_CONTENT.siteText.about,
      ...(partial.about ?? {}),
    },
    footer: {
      ...DEFAULT_SITE_CONTENT.siteText.footer,
      ...(partial.footer ?? {}),
    },
  };
}

function upgradeImagePaths<T>(value: T): T {
  if (typeof value === 'string') {
    if (value.startsWith('/images/')) {
      if (value.endsWith('.jpg')) return `${value.slice(0, -4)}.png` as unknown as T;
      if (value.endsWith('.webp')) return `${value.slice(0, -5)}.png` as unknown as T;
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(upgradeImagePaths) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = upgradeImagePaths(v);
    }
    return out as T;
  }
  return value;
}

export function getInitialSiteContent(): {
  content: FullSiteContent;
  source: 'local' | 'default';
} {
  const cached = readLocalContent();
  if (cached) {
    return {
      content: upgradeImagePaths({
        siteText: mergeSiteText(cached.siteText),
        products: cached.products ?? DEFAULT_SITE_CONTENT.products,
        packages: cached.packages ?? DEFAULT_SITE_CONTENT.packages,
        gallery: cached.gallery ?? DEFAULT_SITE_CONTENT.gallery,
      }),
      source: 'local',
    };
  }
  return { content: DEFAULT_SITE_CONTENT, source: 'default' };
}

export async function loadSiteContent(): Promise<{
  content: FullSiteContent;
  source: 'firestore' | 'local' | 'default';
}> {
  if (isFirebaseConfigured) {
    try {
      const db = await getFirebaseDb();
      if (db) {
        const { doc, getDoc } = await import('firebase/firestore');
        const [textSnap, catSnap, pkgSnap, galSnap] = await Promise.all([
          getDoc(doc(db, COLLECTION_NAME, 'site_text')),
          getDoc(doc(db, COLLECTION_NAME, 'catalogue')),
          getDoc(doc(db, COLLECTION_NAME, 'packages')),
          getDoc(doc(db, COLLECTION_NAME, 'gallery')),
        ]);

        const merged: FullSiteContent = upgradeImagePaths({
          siteText: textSnap.exists()
            ? mergeSiteText(textSnap.data() as Partial<SiteTextData>)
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
        });

        writeLocalContent(merged);
        return { content: merged, source: 'firestore' };
      }
    } catch (err) {
      console.warn('Firestore read failed, falling back to local cache:', err);
    }
  }

  return getInitialSiteContent();
}

export type ContentSectionKey = 'site_text' | 'catalogue' | 'packages' | 'gallery';

export async function saveContentSection(
  section: ContentSectionKey,
  fullContent: FullSiteContent
): Promise<'firestore' | 'local'> {
  writeLocalContent(fullContent);

  if (isFirebaseConfigured) {
    const db = await getFirebaseDb();
    if (db) {
      const { doc, setDoc } = await import('firebase/firestore');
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
  }

  return 'local';
}

export async function seedAllContentToFirestore(
  content: FullSiteContent
): Promise<'firestore' | 'local'> {
  writeLocalContent(content);
  if (isFirebaseConfigured) {
    const db = await getFirebaseDb();
    if (db) {
      const { doc, setDoc } = await import('firebase/firestore');
      const updatedAt = new Date().toISOString();
      await Promise.all([
        setDoc(doc(db, COLLECTION_NAME, 'site_text'), { ...content.siteText, updatedAt }),
        setDoc(doc(db, COLLECTION_NAME, 'catalogue'), { items: content.products, updatedAt }),
        setDoc(doc(db, COLLECTION_NAME, 'packages'), { items: content.packages, updatedAt }),
        setDoc(doc(db, COLLECTION_NAME, 'gallery'), { items: content.gallery, updatedAt }),
      ]);
      return 'firestore';
    }
  }
  return 'local';
}
