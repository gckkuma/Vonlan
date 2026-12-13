/**
 * The six infrastructure sectors Vonlan operates in.
 * CIDA grades and emphasis verified against the 2025 Company Profile.
 * `hasPhotos: false` sectors render as typographic "drawing-sheet" plates
 * until real photography is supplied.
 */

export type SectorSlug =
  | 'water-supply'
  | 'highways-bridges'
  | 'power-energy'
  | 'buildings'
  | 'irrigation'
  | 'sea-airport';

export type SectorIcon = 'droplets' | 'milestone' | 'zap' | 'building' | 'sprout' | 'anchor';

export interface Sector {
  slug: SectorSlug;
  name: string;
  shortName: string;
  icon: SectorIcon;
  grade: string | null;
  count: string;
  tagline: string;
  intro: string;
  scope: string[];
  metrics: string[];
  hasPhotos: boolean;
  metaTitle: string;
  metaDescription: string;
}

export const SECTORS: Sector[] = [
  {
    slug: 'water-supply',
    name: 'Water Supply & Sewerage',
    shortName: 'Water',
    icon: 'droplets',
    grade: 'CIDA C1',
    count: '33 projects',
    tagline: 'Our largest discipline — treatment, transmission, storage.',
    intro:
      "Vonlan's deepest sector. Since 2008 we have delivered more than thirty water supply and sewerage contracts across Sri Lanka and the Maldives — from treatment plants and elevated towers to hundreds of kilometres of transmission and distribution mains — working directly for the National Water Supply & Drainage Board and international engineering firms.",
    scope: [
      'Water treatment plants, intakes & pump stations',
      'Elevated water towers & ground service reservoirs',
      'Transmission & distribution mains — DI, HDPE, uPVC',
      'Sewerage networks & pumping stations',
      'Wastewater & sewage treatment facilities',
      'Desalination & potable water facilities',
      'Rehabilitation, augmentation & pipe replacement',
      'Design-build delivery of complete schemes',
    ],
    metrics: [
      'Treatment plants up to 18,000 m³/day',
      '250 km distribution network in a single contract',
      'Programmes funded by JICA, KfW & IFRC',
    ],
    hasPhotos: false,
    metaTitle: 'Water Supply & Sewerage Construction',
    metaDescription:
      'Water supply & sewerage construction across Sri Lanka — treatment plants, towers, transmission mains. 33 projects. CIDA C1. National Water Board approved.',
  },
  {
    slug: 'highways-bridges',
    name: 'Highways & Bridges',
    shortName: 'Highways',
    icon: 'milestone',
    grade: 'CIDA C3',
    count: '8 projects',
    tagline: 'Expressway viaducts to provincial bridge networks.',
    intro:
      'From expressway viaducts on the Outer Circular Highway to a current programme of KFAED-funded bridges with the Road Development Authority, Vonlan executes technically demanding road and bridge infrastructure alongside leading international and national contractors.',
    scope: [
      'Expressways, highways & interchanges',
      'Viaducts & flyovers — RC & prestressed',
      'Bridge construction, widening & rehabilitation',
      'Road rehabilitation, improvement & maintenance',
      'Asphalt & concrete pavements',
      'Earthworks, drainage, culverts & retaining structures',
    ],
    metrics: [
      'Expressway viaducts on the Outer Circular Highway',
      'KFAED-funded bridges for the Road Development Authority',
      'Joint-venture delivery with national contractors',
    ],
    hasPhotos: false,
    metaTitle: 'Highway & Bridge Construction',
    metaDescription:
      'Highway & bridge construction in Sri Lanka — Outer Circular Highway viaducts, RDA/KFAED bridges, provincial roads. CIDA C3 graded.',
  },
  {
    slug: 'power-energy',
    name: 'Power & Energy',
    shortName: 'Power',
    icon: 'zap',
    grade: null,
    count: '9 projects',
    tagline: 'Civil works for thermal, LNG and hydropower.',
    intro:
      'Vonlan delivers civil and structural works for power generation — from the 300 MW Yugadanavi and 350 MW Sobhadanavi LNG combined-cycle plants at Kerawalapitiya to grid substations and hill-country mini-hydropower. We bring power-grade precision and deep engineering expertise.',
    scope: [
      'Civil & structural works for thermal, gas & LNG power plants',
      'Turbine, cooling-tower & control-building foundations',
      'Hydropower — weirs, headworks, penstocks & powerhouses',
      'Grid substation & switchyard civil works',
      'Civil works for renewable energy projects',
      'Associated buildings, roads & site infrastructure',
    ],
    metrics: [
      'Civil works on both Kerawalapitiya combined-cycle plants',
      'Design-build hydropower, including weir & powerhouse works',
      '132 kV grid substation for the Ceylon Electricity Board',
    ],
    hasPhotos: true,
    metaTitle: 'Power Plant & Hydropower Civil Works',
    metaDescription:
      'Power civil works in Sri Lanka — Sobhadanavi 350MW LNG, Yugadanavi 300MW, grid substations, Kirkoswald hydro. Vonlan Constructions.',
  },
  {
    slug: 'buildings',
    name: 'Building Construction',
    shortName: 'Buildings',
    icon: 'building',
    grade: 'CIDA C1',
    count: '24 projects',
    tagline: 'Landmark, hospitality, institutional & aviation.',
    intro:
      'Our fastest-growing sector and a showcase of finish quality — luxury Maldivian resorts (Alila, Ritz-Carlton, OZO), the R. Premadasa International Cricket Stadium, the Galadari ballroom, Ladies’ College, Cargills’ distribution and retail developments, and BIA airport lounges. Individual contracts reach Rs 800 million.',
    scope: [
      'Hotels, resorts & hospitality',
      'Commercial offices, retail & mixed-use developments',
      'Industrial, warehousing & distribution facilities',
      'Institutional, educational & healthcare buildings',
      'Sports & recreational facilities',
      'Residential & apartment buildings',
      'Refurbishment, fit-out & interiors',
      'In-house design-build & green building delivery',
    ],
    metrics: [
      'Galadari ballroom refurbished in just 45 days',
      'Luxury resorts built on remote Maldivian islands',
      'Five-level retail & cinema complex — Cargills Square',
    ],
    hasPhotos: true,
    metaTitle: 'Building Construction',
    metaDescription:
      'Building construction in Sri Lanka & Maldives — Alila & Ritz-Carlton resorts, R. Premadasa Stadium, Galadari, Cargills, BIA lounges. CIDA C1.',
  },
  {
    slug: 'irrigation',
    name: 'Irrigation',
    shortName: 'Irrigation',
    icon: 'sprout',
    grade: null,
    count: 'Capability',
    tagline: 'Channels, reservoirs & water infrastructure.',
    intro:
      "Vonlan's irrigation capability supports Sri Lanka's agricultural communities through channel construction, reservoir civil works and water distribution — applying the same engineering rigour brought to every Vonlan sector.",
    scope: [
      'Irrigation channels & canals — construction & rehabilitation',
      'Reservoirs, tanks & bund works',
      'Weirs, anicuts & headworks',
      'Intakes, sluices & regulating structures',
      'Water distribution networks',
      'Drainage & flood-control works',
    ],
    metrics: [
      'Works on the Uma Oya Multi-Purpose Development Project',
      'Weir, intake & channel experience from hydropower projects',
      'Large-diameter pipelines — DI, HDPE & uPVC',
    ],
    hasPhotos: false,
    metaTitle: 'Irrigation & Water Infrastructure',
    metaDescription:
      'Irrigation channel construction, reservoir works and water distribution across Sri Lanka. Vonlan Constructions infrastructure.',
  },
  {
    slug: 'sea-airport',
    name: 'Seaports & Airports',
    shortName: 'Sea & Air',
    icon: 'anchor',
    grade: null,
    count: 'Aviation & ports',
    tagline: 'Airport infrastructure & specialist port works.',
    intro:
      'Vonlan extends to aviation and port infrastructure — delivering refurbished international lounges at Bandaranaike International Airport for Airport & Aviation Services, and drawing on established relationships with global contractors for specialist port works.',
    scope: [
      'Passenger terminal buildings, lounges & interiors',
      'Airside & landside civil infrastructure',
      'Port & harbour civil works',
      'Jetties, quays & marine structures',
      'Ancillary buildings & support facilities',
    ],
    metrics: [
      'Araliya Lounge, BIA — refurbished in just 5 months',
      'Lotus Lounge, BIA — completed in 2025',
    ],
    hasPhotos: false,
    metaTitle: 'Seaport & Airport Infrastructure',
    metaDescription:
      'Airport lounge and port infrastructure in Sri Lanka — BIA Araliya & Lotus lounges, and specialist civil works with global partners.',
  },
];

export const SECTOR_MAP: Record<SectorSlug, Sector> = SECTORS.reduce(
  (acc, s) => ({ ...acc, [s.slug]: s }),
  {} as Record<SectorSlug, Sector>,
);

export function getSector(slug: string): Sector | undefined {
  return SECTOR_MAP[slug as SectorSlug];
}
