export const BRAND = {
  name: 'TURBOWASH DOORSTEP',
  tagline: 'PREMIUM CAR CARE. RIGHT AT YOUR DOORSTEP.',
  location: 'Patiala, Punjab, India',
  phoneDisplay: '+91 6280186847',
  phoneRaw: '6280186847',
  telHref: 'tel:+916280186847',
  whatsappUrl: 'https://wa.me/916280186847',
  instagramHandle: '@turbowash_doorstep',
  instagramUrl: 'https://www.instagram.com/turbowash_doorstep/',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Patiala%2C+Punjab%2C+India',
  logoSrc: '/assets/aistudio/57D69A25-FFE5-4C07-8747-CCAF171AF7DC_dd1c3305.jpeg',
} as const;

export const STUDIO_IMAGES = {
  heroSuv: '/src/assets/images/hero_luxury_suv_wash_1797099679856.jpg',
  exteriorFoam: '/src/assets/images/service_exterior_foam_1797099679702.jpg',
  interiorCabin: '/src/assets/images/service_interior_cabin_1797099680895.jpg',
  dashboardDetail: '/src/assets/images/service_dashboard_detail_1797099681175.jpg',
  bodyPolish: '/src/assets/images/service_body_polish_1797099681584.jpg',
  tyreWheel: '/src/assets/images/service_tyre_wheel_1797099680333.jpg',
} as const;

export interface DetailingService {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  focalClassName: string;
}

export const SERVICES: DetailingService[] = [
  {
    id: 'interior-cabin-cleaning',
    index: '01',
    title: 'INTERIOR CABIN CLEANING',
    description: 'Deep cleaning and refreshing of your vehicle’s interior cabin.',
    image: STUDIO_IMAGES.interiorCabin,
    imageAlt: 'Monochrome editorial photograph of a freshly detailed luxury leather car cabin',
    focalClassName: 'object-center',
  },
  {
    id: 'vacuum-cleaning',
    index: '02',
    title: 'VACUUM CLEANING',
    description: 'Professional vacuum cleaning to remove dust, dirt and debris.',
    image: STUDIO_IMAGES.interiorCabin,
    imageAlt: 'Detailed stitched vehicle seating and clean cabin upholstery surfaces',
    focalClassName: 'object-[20%_80%] scale-[1.12]',
  },
  {
    id: 'exterior-foam-wash',
    index: '03',
    title: 'EXTERIOR FOAM WASH',
    description: 'Premium foam washing for a clean and refreshed exterior.',
    image: STUDIO_IMAGES.exteriorFoam,
    imageAlt: 'Dense snow foam cascading across a black luxury sedan hood and front grille',
    focalClassName: 'object-center',
  },
  {
    id: 'interior-dashboard-cleaning',
    index: '04',
    title: 'INTERIOR DASHBOARD CLEANING',
    description: 'Careful cleaning of dashboard surfaces and interior detailing.',
    image: STUDIO_IMAGES.dashboardDetail,
    imageAlt: 'Precision brush cleaning brushed aluminum trim and leather dashboard surfaces',
    focalClassName: 'object-center',
  },
  {
    id: 'body-polish',
    index: '05',
    title: 'BODY POLISH',
    description: 'Enhance your vehicle’s appearance with professional polishing.',
    image: STUDIO_IMAGES.bodyPolish,
    imageAlt: 'Rotary machine polisher refining gloss on a mirror-black vehicle fender',
    focalClassName: 'object-center',
  },
  {
    id: 'tyre-dressing',
    index: '06',
    title: 'TYRE DRESSING',
    description: 'Give tyres a clean, rich and refreshed appearance.',
    image: STUDIO_IMAGES.tyreWheel,
    imageAlt: 'Forged luxury SUV alloy wheel and satin-dressed tyre sidewall with water beading',
    focalClassName: 'object-center',
  },
  {
    id: 'interior-detailing',
    index: '07',
    title: 'INTERIOR DETAILING',
    description: 'Detailed attention to interior surfaces and vehicle cleanliness.',
    image: STUDIO_IMAGES.dashboardDetail,
    imageAlt: 'Detailed steering wheel, console dials, and fine interior trim craftsmanship',
    focalClassName: 'object-[80%_45%] scale-[1.1]',
  },
  {
    id: 'complete-car-detailing',
    index: '08',
    title: 'COMPLETE CAR DETAILING',
    description: 'A comprehensive vehicle cleaning experience combining interior and exterior care.',
    image: STUDIO_IMAGES.heroSuv,
    imageAlt: 'Black luxury SUV receiving full exterior wash and comprehensive detailing care',
    focalClassName: 'object-center',
  },
];

export interface ExcellencePillar {
  index: string;
  title: string;
  description: string;
}

export const EXCELLENCE_PILLARS: ExcellencePillar[] = [
  {
    index: '01',
    title: 'Doorstep Convenience',
    description:
      'Skip waiting rooms and traffic across Patiala. Whether at your residence or workplace, our self-equipped mobile care arrives directly at your chosen driveway.',
  },
  {
    index: '02',
    title: 'Premium Car Care',
    description:
      'Every vehicle—from daily sedans to black flagship SUVs—is treated with pH-balanced foams, soft microfiber media, and surface-safe dressings designed for lasting poise.',
  },
  {
    index: '03',
    title: 'Attention To Every Detail',
    description:
      'Air vents, stitched upholstery, stitched steering consoles, alloy spokes, and window seals receive deliberate hand-guided care where automated washes fall short.',
  },
  {
    index: '04',
    title: 'Professional Cleaning',
    description:
      'Structured sequences from high-pressure pre-rinse and snow foam encapsulation to deep cabin vacuuming and final buffing deliver consistent studio-grade cleanliness.',
  },
];

export type GalleryCategory = 'all' | 'exterior' | 'interior' | 'finish';

export interface GalleryItem {
  id: string;
  title: string;
  discipline: string;
  category: Exclude<GalleryCategory, 'all'>;
  caption: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  focalClassName: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'suv-full-wash',
    title: 'Obsidian SUV Full-Body Wash',
    discipline: 'Luxury SUVs · Exterior Care',
    category: 'exterior',
    caption:
      'Illustrative editorial study: controlled mist rinse and hand wash across deep obsidian SUV bodywork.',
    image: STUDIO_IMAGES.heroSuv,
    imageAlt: 'Black luxury SUV undergoing professional wash with water mist and specular reflections',
    aspectClass: 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto',
    focalClassName: 'object-center',
  },
  {
    id: 'snow-foam-blanket',
    title: 'Thick Snow Foam Encapsulation',
    discipline: 'Foam Washing · Premium Sedans',
    category: 'exterior',
    caption:
      'Illustrative editorial study: high-lubricity snow foam lifting road film gently before contact washing.',
    image: STUDIO_IMAGES.exteriorFoam,
    imageAlt: 'Snow foam blanketing the hood and front grille of a black luxury sedan',
    aspectClass: 'aspect-[4/3]',
    focalClassName: 'object-center',
  },
  {
    id: 'leather-cabin-restoration',
    title: 'Quilted Cabin & Upholstery Care',
    discipline: 'Interior Cleaning · Leather Care',
    category: 'interior',
    caption:
      'Illustrative editorial study: deep cabin cleaning, vacuuming, and gentle conditioning for stitched seats.',
    image: STUDIO_IMAGES.interiorCabin,
    imageAlt: 'Detailed quilted black leather cabin seats inside a luxury coupe',
    aspectClass: 'aspect-[4/3]',
    focalClassName: 'object-center',
  },
  {
    id: 'machine-paint-polish',
    title: 'Mirror-Gloss Body Polish',
    discipline: 'Body Polish · Black Vehicles',
    category: 'finish',
    caption:
      'Illustrative editorial study: machine-guided polishing restoring clarity and crisp reflection on dark clearcoat.',
    image: STUDIO_IMAGES.bodyPolish,
    imageAlt: 'Dual-action polisher creating crisp specular light lines on black paintwork',
    aspectClass: 'aspect-[4/3]',
    focalClassName: 'object-center',
  },
  {
    id: 'precision-dashboard-brush',
    title: 'Dashboard & Console Precision',
    discipline: 'Interior Detailing · Trim Care',
    category: 'interior',
    caption:
      'Illustrative editorial study: ultra-soft bristle dusting across instrument clusters, vents, and brushed metal.',
    image: STUDIO_IMAGES.dashboardDetail,
    imageAlt: 'Detailer cleaning air vents and dashboard trim with a soft detailing brush',
    aspectClass: 'aspect-[4/3]',
    focalClassName: 'object-center',
  },
  {
    id: 'wheel-tyre-finish',
    title: 'Alloy & Satin Tyre Dressing',
    discipline: 'Tyre Dressing · Wheel Finish',
    category: 'finish',
    caption:
      'Illustrative editorial study: deep wheel-face cleaning paired with a non-sling satin tyre dressing.',
    image: STUDIO_IMAGES.tyreWheel,
    imageAlt: 'Forged alloy wheel and dressed tyre sidewall framed with fine water beading',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    focalClassName: 'object-center',
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 'STEP 01',
    title: 'BOOK YOUR SERVICE',
    description: 'Choose your preferred detailing service.',
  },
  {
    stepNumber: 'STEP 02',
    title: 'WE COME TO YOU',
    description: 'Get professional car care at your doorstep.',
  },
  {
    stepNumber: 'STEP 03',
    title: 'ENJOY THE RESULT',
    description: 'Experience a cleaner and refreshed vehicle.',
  },
];

export interface InstagramPreviewTile {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
}

export const INSTAGRAM_TILES: InstagramPreviewTile[] = [
  {
    id: 'ig-1',
    title: 'Doorstep Foam Ritual',
    category: 'Patiala Mobile Wash',
    image: STUDIO_IMAGES.exteriorFoam,
    imageAlt: 'Foam wash preview on black sedan hood for TURBOWASH DOORSTEP Instagram',
  },
  {
    id: 'ig-2',
    title: 'Black SUV Gloss Care',
    category: 'Exterior Detailing',
    image: STUDIO_IMAGES.heroSuv,
    imageAlt: 'Black SUV exterior detailing preview for TURBOWASH DOORSTEP Instagram',
  },
  {
    id: 'ig-3',
    title: 'Cabin & Trim Precision',
    category: 'Interior Detailing',
    image: STUDIO_IMAGES.dashboardDetail,
    imageAlt: 'Interior dashboard brush detailing preview for TURBOWASH DOORSTEP Instagram',
  },
  {
    id: 'ig-4',
    title: 'Tyre & Alloy Revival',
    category: 'Wheel & Tyre Dressing',
    image: STUDIO_IMAGES.tyreWheel,
    imageAlt: 'Alloy wheel and dressed tyre preview for TURBOWASH DOORSTEP Instagram',
  },
];
