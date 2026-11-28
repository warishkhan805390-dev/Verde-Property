import { BlogPost, Property, ServicePillar, TeamMember } from '../types';

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/src/assets/images/hero_modern_kitchen_interior_1795799339199.jpg',
    alt: 'Bright contemporary open-concept kitchen and dining room opening to a landscaped garden',
    kicker: 'Start your next property search with confidence',
    headlineStart: 'We are ',
    headlineAccent: 'smart',
    subtext:
      'Verified residential homes, townhouses, and commercial spaces curated for modern living.',
    ctaLabel: 'See all Features',
  },
  {
    id: 'slide-2',
    image: '/src/assets/images/hero_luxury_villa_exterior_1795799340172.jpg',
    alt: 'Modern glass and timber architectural residence surrounded by manicured green lawns at sunset',
    kicker: 'Curated architectural residences across prime neighborhoods',
    headlineStart: 'Spaces built ',
    headlineAccent: 'bright',
    subtext:
      'Compare floor plans, estimate monthly payments, and schedule private tours online.',
    ctaLabel: 'Browse Properties',
  },
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Meridian Glass Tower Suite',
    status: 'For Sale',
    type: 'Commercial',
    location: 'Downtown District',
    address: '410 Meridian Plaza, Downtown District',
    price: 940000,
    priceLabel: '$940,000',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 2150,
    yearBuilt: 2023,
    image: '/src/assets/images/property_glass_tower_1795799340111.jpg',
    description:
      'Floor-to-ceiling low-emissivity glass facade overlooking the central business corridor. Ideal for design studios, executive residences, or boutique advisory offices with private elevator lobby access.',
    amenities: [
      '24/7 Concierge Security',
      'Underground EV Parking',
      'Double-Glazed Acoustic Glass',
      'Smart Climate Control',
      'Rooftop Lounge Access',
    ],
    agentName: 'Rohan Malhotra',
    agentPhone: '+1-234-567-8911',
    featured: true,
  },
  {
    id: 'prop-2',
    title: 'Harbor Row Heritage Townhouses',
    status: 'For Sale',
    type: 'Townhouse',
    location: 'Harbor Front',
    address: '28 Cobblestone Lane, Harbor Front',
    price: 625000,
    priceLabel: '$625,000',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1920,
    yearBuilt: 2021,
    image: '/src/assets/images/property_colorful_townhouses_1795799340750.jpg',
    description:
      'Restored multi-level gabled townhouse along a quiet brick-paved promenade. Features high-ceiling living rooms, sunlit casement windows, a private courtyard garden, and custom millwork.',
    amenities: [
      'Private Courtyard Patio',
      'Restored Hardwood Floors',
      'Walkable Waterfront Promenade',
      'Custom Chef Kitchen',
      'Dedicated Mudroom Storage',
    ],
    agentName: 'Elena Vance',
    agentPhone: '+1-234-567-8912',
    featured: true,
  },
  {
    id: 'prop-3',
    title: 'Oakridge Gabled Family Residence',
    status: 'For Sale',
    type: 'Family Home',
    location: 'Oakridge Suburbs',
    address: '114 Cedar Crest Drive, Oakridge Suburbs',
    price: 785000,
    priceLabel: '$785,000',
    bedrooms: 4,
    bathrooms: 3,
    areaSqFt: 2840,
    yearBuilt: 2022,
    image: '/src/assets/images/property_suburban_home_1795799340181.jpg',
    description:
      'Generous two-story family home set on a landscaped corner lot with stone walkway, covered porch, two-car garage, and an upstairs balcony overlooking mature oak trees.',
    amenities: [
      'Two-Car Attached Garage',
      'Landscaped Front & Back Lawn',
      'Home Office & Study Nook',
      'Solar-Ready Roof Framing',
      'Walk-in Primary Wardrobe',
    ],
    agentName: 'Marcus Reid',
    agentPhone: '+1-234-567-8914',
    featured: true,
  },
  {
    id: 'prop-4',
    title: 'Skyline Corner Penthouse',
    status: 'For Rent',
    type: 'Penthouse',
    location: 'Midtown West',
    address: '880 Westview Avenue, Penthouse 14B',
    price: 4200,
    priceLabel: '$4,200 / mo',
    bedrooms: 3,
    bathrooms: 2,
    areaSqFt: 1780,
    yearBuilt: 2024,
    image: '/src/assets/images/property_penthouse_living_1795799341853.jpg',
    description:
      'Corner penthouse flooded with southern light through 11-foot windows. Includes a wrap-around terrace, wide-plank white oak flooring, and bespoke stone countertops.',
    amenities: [
      'Wrap-Around Private Terrace',
      'Panoramic City Views',
      'In-Unit Laundry & Pantry',
      'Resident Fitness Studio',
      'Keyless Smart Lock Entry',
    ],
    agentName: 'Elena Vance',
    agentPhone: '+1-234-567-8912',
    featured: true,
  },
  {
    id: 'prop-5',
    title: 'Greenfield Open-Plan Villa',
    status: 'New Launch',
    type: 'Family Home',
    location: 'Tech Corridor',
    address: '19 Willowbrook Court, Tech Corridor',
    price: 1150000,
    priceLabel: '$1,150,000',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3420,
    yearBuilt: 2025,
    image: '/src/assets/images/hero_luxury_villa_exterior_1795799340172.jpg',
    description:
      'Architectural timber-and-glass residence designed for indoor-outdoor living. Features an infinity reflecting pool, green roof terrace, and triple-zone heat-pump conditioning.',
    amenities: [
      'Infinity Lap Pool',
      'Green Sedum Roof Terrace',
      'Floor-to-Ceiling Glass Walls',
      'Outdoor Dining Pavilion',
      'Home Battery Backup',
    ],
    agentName: 'Priya Nair',
    agentPhone: '+1-234-567-8918',
    featured: true,
  },
  {
    id: 'prop-6',
    title: 'Parkside Walnut Kitchen Residence',
    status: 'For Rent',
    type: 'Apartment',
    location: 'Downtown District',
    address: '72 Parkside Terrace, Unit 4A',
    price: 3100,
    priceLabel: '$3,100 / mo',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1380,
    yearBuilt: 2023,
    image: '/src/assets/images/hero_modern_kitchen_interior_1795799339199.jpg',
    description:
      'Garden-level apartment featuring walnut kitchen cabinetry, waterfall stone island, professional gas range, and folding glass doors opening directly onto a private landscaped patio.',
    amenities: [
      'Folding Patio Glass Wall',
      'Walnut Custom Cabinetry',
      'Private Garden Deck',
      'Bike Storage & Parcel Room',
      'Pet-Friendly Community',
    ],
    agentName: 'Rohan Malhotra',
    agentPhone: '+1-234-567-8911',
    featured: true,
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'srv-booking',
    title: 'Property Booking',
    shortDescription:
      'Reserve private walkthroughs and lock preferred units online with transparent slot availability.',
    fullDescription:
      'Schedule in-person or live video walkthroughs directly with the listing advisor. Once you choose a home, place a fully refundable reservation hold while completing inspection and financing checks.',
    highlights: [
      'Same-day or weekend tour scheduling',
      '48-hour unit reservation lock',
      'Digital floor plan and disclosure packet',
    ],
    iconName: 'home',
  },
  {
    id: 'srv-payment',
    title: 'Payment Guarantee',
    shortDescription:
      'Escrow-backed booking deposits and itemized closing breakdowns with zero surprise fees.',
    fullDescription:
      'Every transaction moves through verified escrow accounts with milestone-based releases. Buyers and tenants receive upfront cost sheets detailing stamp duty, maintenance, and closing dates.',
    highlights: [
      'Protected escrow milestone disbursements',
      'Clear itemized closing cost summary',
      'Verified title & lien clearance report',
    ],
    iconName: 'shield',
  },
  {
    id: 'srv-management',
    title: 'House Management',
    shortDescription:
      'Full-service tenant screening, preventive maintenance, and monthly rental reporting for owners.',
    fullDescription:
      'Own property without day-to-day operational hassle. Our management team handles lease renewals, seasonal maintenance inspections, utility coordination, and transparent owner statements.',
    highlights: [
      'Background-checked tenant placement',
      'Scheduled HVAC, plumbing & roof checks',
      'Monthly rent & expense ledger reports',
    ],
    iconName: 'building',
  },
  {
    id: 'srv-deal',
    title: 'Property Deal',
    shortDescription:
      'Dedicated negotiation advisors and vetted legal agreements from first offer through key handover.',
    fullDescription:
      'Our advisors benchmark recent neighborhood comps before drafting offers so you never overpay. We coordinate appraisals, mortgage lenders, and closing attorneys on one unified timeline.',
    highlights: [
      'Comparative neighborhood valuation brief',
      'Offer drafting and counter-negotiation',
      'Coordinated inspection to closing timeline',
    ],
    iconName: 'handshake',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Elena Vance',
    role: 'Managing Partner · Residential',
    specialty: 'Waterfront Townhouses & Penthouses',
    experienceYears: 12,
    dealsClosed: 184,
    phone: '+1-234-567-8912',
    email: 'elena.vance@verdeproperty.com',
    bio: 'Leads residential brokerage across Harbor Front and Midtown West, advising families and relocating executives on high-light urban residences.',
    initials: 'EV',
  },
  {
    id: 'team-2',
    name: 'Rohan Malhotra',
    role: 'Director · Commercial & Mixed-Use',
    specialty: 'Office Suites & Urban Developments',
    experienceYears: 10,
    dealsClosed: 142,
    phone: '+1-234-567-8911',
    email: 'rohan.m@verdeproperty.com',
    bio: 'Specializes in glass-tower commercial acquisitions, adaptive reuse spaces, and long-term yield optimization for independent investors.',
    initials: 'RM',
  },
  {
    id: 'team-3',
    name: 'Marcus Reid',
    role: 'Senior Advisor · Suburban Estates',
    specialty: 'Single-Family Homes & School Zones',
    experienceYears: 9,
    dealsClosed: 128,
    phone: '+1-234-567-8914',
    email: 'marcus.reid@verdeproperty.com',
    bio: 'Deep specialist in Oakridge Suburbs family homes, structural inspection readiness, and neighborhood resale value benchmarking.',
    initials: 'MR',
  },
  {
    id: 'team-4',
    name: 'Priya Nair',
    role: 'Head of Property Management',
    specialty: 'Portfolio Care & New Launches',
    experienceYears: 8,
    dealsClosed: 165,
    phone: '+1-234-567-8918',
    email: 'priya.nair@verdeproperty.com',
    bio: 'Oversees developer pre-launches in Tech Corridor and manages over 240 leased apartments and villas with 98% occupancy retention.',
    initials: 'PN',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: '7 Structural Checks Before Making an Offer on a Family Home',
    category: 'Buyer Guide',
    date: 'November 18, 2026',
    readTime: '5 min read',
    author: 'Marcus Reid',
    image: '/src/assets/images/property_suburban_home_1795799340181.jpg',
    excerpt:
      'Beyond staging and fresh paint: how to evaluate roof pitch drainage, window seals, and foundation grading during your first walkthrough.',
    content: [
      'Cosmetic updates like fresh cabinetry or accent walls are easy to spot during a twenty-minute open house, yet long-term ownership costs are almost always shaped by building envelope health.',
      'Start outdoors before stepping inside. Walk the perimeter foundation looking for positive soil slope away from the basement wall, clean downspout extensions, and uniform shingle alignment along gabled ridges.',
      'Inside, test water pressure simultaneously across upper and lower bathrooms, inspect electrical panel amperage labels (200-amp service is ideal for modern EV chargers and heat pumps), and look closely at window frame corners for condensation.',
      'Bringing a concise checklist turns an emotional first tour into an objective comparison across every home on your shortlist.',
    ],
  },
  {
    id: 'blog-2',
    title: 'Why Natural Daylight and Outdoor Flow Drive Long-Term Resale Value',
    category: 'Architecture',
    date: 'November 10, 2026',
    readTime: '4 min read',
    author: 'Elena Vance',
    image: '/src/assets/images/hero_modern_kitchen_interior_1795799339199.jpg',
    excerpt:
      'Properties with wide glass patio openings and dual-aspect living zones consistently command stronger offers and shorter days on market.',
    content: [
      'Across 180 residential transactions closed by our advisory team over the past three years, dual-aspect homes with direct kitchen-to-patio sightlines spent 28% fewer days on the market than comparable enclosed floor plans.',
      'Buyers increasingly prioritize flexible entertaining kitchens paired with effortless indoor-outdoor flow—sliding or folding glass walls that turn a compact yard into a true dining extension.',
      'When comparing two similarly priced listings, orientation and window-to-wall ratio cannot be renovated easily later, making natural light one of the smartest fundamentals to prioritize early.',
    ],
  },
  {
    id: 'blog-3',
    title: 'Townhouse vs. High-Rise Penthouse: Comparing Annual Holding Costs',
    category: 'Market Insights',
    date: 'October 29, 2026',
    readTime: '6 min read',
    author: 'Rohan Malhotra',
    image: '/src/assets/images/property_colorful_townhouses_1795799340750.jpg',
    excerpt:
      'A practical breakdown of HOA dues, reserve studies, insurance coverage, and appreciation patterns across urban housing formats.',
    content: [
      'Sticker price is only half of monthly housing affordability. High-rise penthouses bundle concierge staffing, facade maintenance, and shared amenity upkeep into predictable monthly HOA dues.',
      'Fee-simple townhouses often carry lower monthly association fees, placing exterior painting, roofing reserves, and garden care directly in the homeowner’s hands—which offers greater control for hands-on owners.',
      'Before committing, review five-year HOA reserve study summaries alongside local property tax assessments so your true five-year cost of ownership stays transparent.',
    ],
  },
];

export const LOCATIONS = [
  'Downtown District',
  'Harbor Front',
  'Oakridge Suburbs',
  'Midtown West',
  'Tech Corridor',
];

export const PROPERTY_TYPES = [
  'Family Home',
  'Townhouse',
  'Apartment',
  'Commercial',
  'Penthouse',
];
