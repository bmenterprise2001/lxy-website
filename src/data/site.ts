export const BRAND = {
  name: 'LXY STUDIO & CONSTRUCTION',
  legal: 'M/s LXY Studio / M/s LXY Construction',
  logo: '/images/lxy-logo.png',
  tagline: 'PLAN • DESIGN • BUILD • TRANSFORM',
  heroTagline: 'BRICKS, WIRES, PIPES & PERFECTION. ALL UNDER ONE ROOF.',
  address:
    '53/N, Nandanvan-5, Nr. Prerna Tirth Bunglows, Satellite, Jodhpur Gam, Ahmedabad - 380015, Gujarat',
  serviceAreas: 'Serving Ahmedabad, Gandhinagar & Bhavnagar',
  serviceAreasFull: 'Serving Ahmedabad, Gandhinagar & Bhavnagar (and across Gujarat)',
  email: 'info@lxyconstruction.in',
  coordinates: '23.0225° N, 72.5714° E · SATELLITE, AHMEDABAD',
  foundingPartners: ['Jaydeep Gohil', 'Dikshit Kalani', 'Jalpan Sarvaiya'],
  phones: [
    { display: '+91 90677 00301', digits: '919067700301', primary: true },
    { display: '+91 84013 07167', digits: '918401307167', primary: false },
    { display: '+91 73833 70069', digits: '917383370069', primary: false },
  ],
  primaryPhone: '919067700301',
} as const

export const whatsappLink = (message?: string, digits: string = BRAND.primaryPhone) => {
  const base = digits === BRAND.primaryPhone ? 'https://wa.me/919067700301' : `https://wa.me/${digits}`
  return `${base}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export const VALUE_PILLARS = [
  { title: 'Personalized Approach', note: 'Spaces shaped around how you actually live and work.' },
  { title: 'Premium Quality', note: 'Honest materials, precise joinery, enduring finish.' },
  { title: 'End-to-End Management', note: 'One accountable team from first sketch to handover.' },
  { title: 'Trusted Experts', note: 'Architecture, interiors and civil works under one roof.' },
]

export interface Service {
  name: string
  description: string
  image: string
  tag: string
}

export const SERVICES: Service[] = [
  {
    name: 'Architectural Design',
    description:
      'Site-responsive architecture with clean massing, thoughtful daylight, ventilation and timeless proportions — drawn to construction-grade detail.',
    image: '/images/service-01.jpg',
    tag: '01 / FORM & STRUCTURE',
  },
  {
    name: 'Interior Design',
    description:
      'Layered material palettes, bespoke furniture, lighting and detailing tailored to the way each room is used, from private residences to workspaces.',
    image: '/images/service-02.jpg',
    tag: '02 / LIVING SPACES',
  },
  {
    name: '3D Visualization',
    description:
      'Photorealistic interior and exterior renders, walkthroughs and material studies so every decision is made with total clarity before execution begins.',
    image: '/images/service-03.jpg',
    tag: '03 / SEE IT FIRST',
  },
  {
    name: 'Space Planning & Layout',
    description:
      'Circulation, functional zoning and furniture layouts that make every square foot work harder without compromising openness or calm.',
    image: '/images/service-04.jpg',
    tag: '04 / EVERY INCH COUNTED',
  },
  {
    name: 'Construction & Civil Works',
    description:
      'Structural execution, masonry, MEP coordination and finishing by an experienced site team with disciplined quality checks at every stage.',
    image: '/images/service-05.jpg',
    tag: '05 / BUILT TO LAST',
  },
  {
    name: 'Renovations & Modernization',
    description:
      'Sensitive restructuring, services upgrades and complete aesthetic renewal for homes and commercial spaces ready for a new chapter.',
    image: '/images/service-06.jpg',
    tag: '06 / REIMAGINE',
  },
  {
    name: 'Project Management',
    description:
      'Single-point accountability for schedules, vendors, budgets, site audits and snag-free handover — with transparent progress updates throughout.',
    image: '/images/service-07.jpg',
    tag: '07 / ONE POINT OF CONTROL',
  },
  {
    name: 'Turnkey Solutions',
    description:
      'Design, approvals, civil construction, interiors, bespoke furniture and styling delivered as one seamless, fully managed commitment.',
    image: '/images/service-08.jpg',
    tag: '08 / ALL UNDER ONE ROOF',
  },
]

export interface Hotspot {
  id: string
  x: number
  y: number
  /** Optional image-percentage position used on narrow screens (<768px) where the photo is cropped. */
  mobileX?: number
  mobileY?: number
  name: string
  category: string
  material: string
  specs: string
  indicativePrice: string
}

export interface ShowroomScene {
  number: string
  title: string
  subtitle: string
  division: 'Living Spaces' | 'Private Suites'
  divisionShort: string
  image: string
  elevation: string
  /** Optional object-position (x %) used on narrow screens (<768px). */
  mobileFocus?: number
  description: string
  hotspots: Hotspot[]
}

export const SHOWROOM_SCENES: ShowroomScene[] = [
  {
    number: '01',
    title: 'Foyer & Pooja Niche',
    subtitle: 'Krishna relief panel, teak & cane shoe console, marble flooring',
    division: 'Living Spaces',
    divisionShort: 'SIGNATURE RESIDENCE · FOYER',
    image: '/images/ongoing/render-000.jpg',
    elevation: 'ENTRY · POOJA NICHE',
    description:
      'A composed arrival: a recessed pooja niche lit from a coffered ceiling, anchored by a floating teak console and a cane-fronted shoe cabinet.',
    hotspots: [
      {
        id: 's1a',
        x: 37,
        y: 33,
        mobileX: 40,
        name: 'Krishna Relief Pooja Panel',
        category: 'Sacred Art & Niche',
        material: 'Carved relief panel in antique bronze finish',
        specs: 'Recessed niche · coffered ceiling light · floating teak console below',
        indicativePrice: 'Signature Residence · In Execution',
      },
      {
        id: 's1b',
        x: 64,
        y: 60,
        mobileX: 61,
        name: 'Teak & Cane Shoe Console',
        category: 'Bespoke Joinery',
        material: 'Natural teak frame / woven cane fronts',
        specs: 'Stepped two-tier cabinet · brass knobs · concealed shoe storage',
        indicativePrice: 'Signature Residence · In Execution',
      },
    ],
  },
  {
    number: '02',
    title: 'Living Room & Arched Partition',
    subtitle: 'Black-framed fluted glass arches, floating cane TV console',
    division: 'Living Spaces',
    divisionShort: 'SIGNATURE RESIDENCE · LIVING',
    image: '/images/ongoing/render-002.jpg',
    elevation: 'LIVING · PARTITION',
    description:
      'Arched fluted-glass screens divide the living room from the kitchen while keeping light and sightlines open across the home.',
    hotspots: [
      {
        id: 's2a',
        x: 47,
        y: 50,
        name: 'Arched Fluted-Glass Partition',
        category: 'Architectural Screen',
        material: 'Black metal frames / reeded fluted glass',
        specs: 'Sliding arched panels · light-diffusing glass · kitchen beyond',
        indicativePrice: 'Signature Residence · In Execution',
      },
      {
        id: 's2b',
        x: 74,
        y: 70,
        mobileX: 68,
        mobileY: 70,
        name: 'Floating Cane TV Console',
        category: 'Bespoke Joinery',
        material: 'Ivory lacquer / natural cane inserts',
        specs: 'Wall-hung unit · cane-fronted shutters · rounded ends',
        indicativePrice: 'Signature Residence · In Execution',
      },
    ],
  },
  {
    number: '03',
    title: 'Living Room Lounge',
    subtitle: 'Curved bouclé sofa, arched display niches & carved mandir screen',
    division: 'Living Spaces',
    divisionShort: 'SIGNATURE RESIDENCE · LIVING',
    image: '/images/ongoing/render-003.jpg',
    elevation: 'LIVING · LOUNGE',
    description:
      'Soft curves, lime-toned walls and arched niches lined with walnut shelves create a calm lounge beside the carved mandir screen.',
    hotspots: [
      {
        id: 's3a',
        x: 52,
        y: 64,
        name: 'Curved Bouclé Sofa',
        category: 'Bespoke Furniture',
        material: 'Ivory bouclé upholstery / walnut plinth base',
        specs: 'Rounded modular seating · deep cushions · matching ottoman',
        indicativePrice: 'Signature Residence · In Execution',
      },
      {
        id: 's3b',
        x: 33,
        y: 36,
        mobileX: 31,
        name: 'Carved Mandir Screen',
        category: 'Sacred Joinery',
        material: 'Carved timber screen / brass bells',
        specs: 'Arched carved panels · hanging brass bells · walnut accents',
        indicativePrice: 'Signature Residence · In Execution',
      },
    ],
  },
  {
    number: '04',
    title: 'Kitchen & Island',
    subtitle: 'Fluted-glass uppers, dark stone backsplash & walnut-fluted island',
    division: 'Living Spaces',
    divisionShort: 'SIGNATURE RESIDENCE · KITCHEN',
    image: '/images/ongoing/render-004.jpg',
    elevation: 'KITCHEN · ISLAND',
    mobileFocus: 30,
    description:
      'A precise working kitchen: warm ivory cabinetry, fluted-glass display uppers, a dark stone backsplash and a marble-topped island wrapped in fluted walnut.',
    hotspots: [
      {
        id: 's4a',
        x: 31,
        y: 72,
        mobileX: 31,
        mobileY: 72,
        name: 'Walnut-Fluted Kitchen Island',
        category: 'Bespoke Millwork',
        material: 'Fluted walnut / marble countertop',
        specs: 'Rounded corners · breakfast ledge · prep surface',
        indicativePrice: 'Signature Residence · In Execution',
      },
      {
        id: 's4b',
        x: 62,
        y: 27,
        mobileX: 44,
        mobileY: 28,
        name: 'Fluted-Glass Upper Cabinets',
        category: 'Kitchen Joinery',
        material: 'Ivory laminate / fluted glass / brass knobs',
        specs: 'Internally lit display units · open walnut niche below',
        indicativePrice: 'Signature Residence · In Execution',
      },
    ],
  },
  {
    number: '05',
    title: 'Master Bedroom Suite',
    subtitle: 'Palm mural arch, scalloped bouclé bed & cane wardrobes',
    division: 'Private Suites',
    divisionShort: 'SIGNATURE RESIDENCE · BEDROOM',
    image: '/images/ongoing/render-009.jpg',
    elevation: 'BEDROOM · SUITE',
    description:
      'A restful suite framed by a timber-edged arch of hand-painted palms, a scalloped bouclé bed and a softly lit coffered ceiling.',
    hotspots: [
      {
        id: 's5a',
        x: 41,
        y: 40,
        name: 'Arched Palm Mural Headboard',
        category: 'Feature Wall',
        material: 'Botanical palm mural / timber arch surround',
        specs: 'Full-height arch · scalloped upholstered headboard in front',
        indicativePrice: 'Signature Residence · In Execution',
      },
      {
        id: 's5b',
        x: 46,
        y: 72,
        name: 'Scalloped Bouclé Bed',
        category: 'Bespoke Furniture',
        material: 'Ivory bouclé upholstery / blush linen',
        specs: 'Rounded bolster base · channelled headboard · low profile',
        indicativePrice: 'Signature Residence · In Execution',
      },
    ],
  },
]

export interface Project {
  id: string
  number: string
  title: string
  location: string
  area: string
  typology: string
  division: string
  image: string
  brief: string
  scope: string[]
  specs: { label: string; value: string }[]
}

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    number: '01',
    title: 'The Courtyard Residence',
    location: 'Satellite, Ahmedabad',
    area: '4,800 sq.ft.',
    typology: 'Turnkey Villa + Interiors',
    division: 'LXY Construction + LXY Studio',
    image: '/images/project-01.jpg',
    brief:
      'A concept study for a climate-responsive family villa organised around a planted central court, balancing private quiet zones with generous spaces for gathering.',
    scope: ['Architectural Design', 'Construction & Civil Works', 'Interior Design', 'Turnkey Solutions'],
    specs: [
      { label: 'PLOT CONFIGURATION', value: 'G + 1 Residential' },
      { label: 'MATERIAL LANGUAGE', value: 'Jaisalmer Limestone · Burma Teak · Lime Plaster' },
      { label: 'DELIVERY WINDOW', value: '11 – 14 Months (Indicative)' },
    ],
  },
  {
    id: 'p2',
    number: '02',
    title: 'Nandanvan Penthouse',
    location: 'Jodhpur Gam, Ahmedabad',
    area: '3,200 sq.ft.',
    typology: 'Luxury Interior & Bespoke Furniture',
    division: 'LXY Studio',
    image: '/images/project-02.jpg',
    brief:
      'An interior concept study using warm alabaster surfaces, fluted timber and tailored furniture to bring calm and continuity to a double-height city penthouse.',
    scope: ['Interior Design', 'Space Planning & Layout', '3D Visualization', 'Bespoke Furniture'],
    specs: [
      { label: 'INTERIOR AREA', value: '3,200 sq.ft.' },
      { label: 'MATERIAL LANGUAGE', value: 'Italian Travertine · Walnut · Brushed Brass' },
      { label: 'DELIVERY WINDOW', value: '6 – 9 Months (Indicative)' },
    ],
  },
  {
    id: 'p3',
    number: '03',
    title: 'Saffron Corporate Lounge',
    location: 'SG Highway, Ahmedabad',
    area: '6,500 sq.ft.',
    typology: 'Commercial Fit-Out',
    division: 'LXY Studio + LXY Construction',
    image: '/images/project-03.jpg',
    brief:
      'A workplace concept study pairing disciplined meeting rooms with a warm hospitality-grade reception and collaborative lounge.',
    scope: ['Space Planning & Layout', 'Project Management', 'Interior Design', 'Construction & Civil Works'],
    specs: [
      { label: 'TYPOLOGY', value: 'Corporate Office & Client Lounge' },
      { label: 'MATERIAL LANGUAGE', value: 'Exposed Concrete · Acoustic Timber · Stone' },
      { label: 'DELIVERY WINDOW', value: '7 – 10 Months (Indicative)' },
    ],
  },
  {
    id: 'p4',
    number: '04',
    title: 'Gir Retreat Villa',
    location: 'Saurashtra, Gujarat',
    area: '5,400 sq.ft.',
    typology: 'Civil Construction & Landscape',
    division: 'LXY Construction',
    image: '/images/project-04.jpg',
    brief:
      'A weekend-home concept study shaped by deep verandahs, local stone and shaded outdoor rooms suited to the Saurashtra climate.',
    scope: ['Architectural Design', 'Construction & Civil Works', 'Project Management'],
    specs: [
      { label: 'CONFIGURATION', value: 'G + 1 with Courtyard & Verandah' },
      { label: 'MATERIAL LANGUAGE', value: 'Local Stone · Terracotta · Exposed Concrete' },
      { label: 'DELIVERY WINDOW', value: '12 – 14 Months (Indicative)' },
    ],
  },
  {
    id: 'p5',
    number: '05',
    title: 'Prerna Design Studio',
    location: 'Prahlad Nagar, Ahmedabad',
    area: '2,100 sq.ft.',
    typology: 'Bespoke Furniture & Lighting',
    division: 'LXY Studio',
    image: '/images/project-05.jpg',
    brief:
      'A showroom and studio concept study demonstrating modular joinery, custom lighting and material samples in a gallery-like setting.',
    scope: ['Interior Design', '3D Visualization', 'Bespoke Furniture & Lighting'],
    specs: [
      { label: 'TYPOLOGY', value: 'Studio & Material Gallery' },
      { label: 'MATERIAL LANGUAGE', value: 'Fluted Walnut · Brushed Brass · Travertine' },
      { label: 'DELIVERY WINDOW', value: '4 – 6 Months (Indicative)' },
    ],
  },
]

export interface Material {
  name: string
  origin: string
  finish: string
  application: string
  description: string
  image: string
}

export const MATERIALS: Material[] = [
  {
    name: 'Jaisalmer Limestone',
    origin: 'Rajasthan',
    finish: 'Warm honey grain, honed matte finish',
    application: 'Flooring, facade cladding, courtyard steps',
    description: 'A sun-toned sedimentary stone that ages gracefully in Gujarat light.',
    image: '/images/material-01-limestone.jpg',
  },
  {
    name: 'Burma Teak & American Walnut',
    origin: 'Sustainably sourced',
    finish: 'Hand-oiled joinery',
    application: 'Doors, fluted panelling, bespoke furniture',
    description: 'Fine-grained hardwoods selected for warmth, stability and tactile depth.',
    image: '/images/material-02-walnut.jpg',
  },
  {
    name: 'Hand-Cast Brushed Brass',
    origin: 'Moradabad / Gujarat artisans',
    finish: 'Living patina hardware',
    application: 'Handles, lighting, inlay & architectural trims',
    description: 'Artisan-cast details that develop a character-rich patina over time.',
    image: '/images/material-03-brass.jpg',
  },
  {
    name: 'Italian Silver Travertine',
    origin: 'Tivoli',
    finish: 'Architectural stone cladding',
    application: 'Feature walls, consoles, bathroom vanities',
    description: 'Quiet horizontal veining with a cool silver undertone for refined contrast.',
    image: '/images/material-04-travertine.jpg',
  },
  {
    name: 'Lime Plaster & Terracotta',
    origin: 'Kutch / Ahmedabad',
    finish: 'Breathable tactile walls',
    application: 'Living room walls, niches, curved features',
    description: 'Hand-trowelled mineral surfaces that keep interiors cool and quietly textured.',
    image: '/images/material-05-terracotta.jpg',
  },
  {
    name: 'Exposed Architectural Concrete',
    origin: 'LXY Construction',
    finish: 'Structural minimalism',
    application: 'Columns, soffits, facades & staircase cores',
    description: 'Honest structure expressed as finish, executed with formwork precision.',
    image: '/images/material-06-concrete.jpg',
  },
]

export const PROCESS_PHASES = [
  {
    number: '01',
    title: 'Discovery & Site Survey',
    detail: 'Understanding lifestyle, budget and site conditions; measured survey and feasibility notes.',
  },
  {
    number: '02',
    title: 'Spatial Concept & 3D Visualization',
    detail: 'Layout options, mood boards and photorealistic views to align on direction early.',
  },
  {
    number: '03',
    title: 'Technical CAD & Material Lock',
    detail: 'Construction drawings, MEP coordination, BOQ and final material and finish schedules.',
  },
  {
    number: '04',
    title: 'Civil Execution & Millwork Fabrication',
    detail: 'Site works, quality checkpoints and parallel fabrication of bespoke furniture and joinery.',
  },
  {
    number: '05',
    title: 'Styling, Quality Audit & Handover',
    detail: 'Lighting tuning, accessories, snag audit and documented handover with maintenance guidance.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Having the architect, interior team and civil contractor answer to one studio made the entire build feel calm and predictable. Every detail was discussed before it was built.',
    attribution: 'Residential Client',
    location: 'Satellite, Ahmedabad',
  },
  {
    quote:
      'The material honesty is what stayed with us — the timber, stone and lighting feel considered in every room, and the site was managed with remarkable discipline.',
    attribution: 'Penthouse Client',
    location: 'Jodhpur Gam, Ahmedabad',
  },
  {
    quote:
      'From spatial planning to final handover, the team kept timelines and quality transparent. Our workplace now feels like a space built for how we actually work.',
    attribution: 'Commercial Client',
    location: 'SG Highway, Ahmedabad',
  },
]

export const FAQS = [
  {
    q: 'What does LXY Studio & Construction take care of?',
    a: 'We offer eight official services: Architectural Design, Interior Design, 3D Visualization, Space Planning & Layout, Construction & Civil Works, Renovations & Modernization, Project Management, and Turnkey Solutions. You can engage us for a single discipline or for the complete project under one roof.',
  },
  {
    q: 'How long does a turnkey project usually take?',
    a: 'A typical delivery window is 04 – 14 months, depending on built-up area, structural complexity and the level of bespoke craftsmanship. Design-only and interior packages are shorter; full turnkey villa construction sits toward the longer end.',
  },
  {
    q: 'Do you handle custom furniture and interiors together?',
    a: 'Yes. LXY Studio designs and gets bespoke furniture, joinery, lighting and soft furnishings fabricated to match the architecture, so proportions, materials and finishes stay consistent throughout the home.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'Serving Ahmedabad, Gandhinagar & Bhavnagar (and across Gujarat). Our registered office is in Satellite, Jodhpur Gam, Ahmedabad.',
  },
  {
    q: 'How does project management work?',
    a: 'One point of contact manages schedules, vendor coordination, site audits, material approvals and quality checkpoints, with transparent progress updates until documented handover.',
  },
  {
    q: 'Is the investment estimator a final quotation?',
    a: 'No — the estimator gives an indicative investment range based on service type, approximate built-up area, material tier and add-ons. A precise quotation is prepared after understanding your site and detailed scope. Share your estimate on WhatsApp to begin.',
  },
]

export const PROCESS_TIMELINE = '04 – 14 MONTHS'

export const ESTIMATOR_OPTIONS = {
  tiers: [
    {
      id: 'essential',
      name: 'Essential',
      multiplier: 0.8,
      note: 'Clean, durable specifications & smart value engineering.',
    },
    {
      id: 'signature',
      name: 'Signature',
      multiplier: 1.0,
      note: 'Our balanced standard of refined finishes & tailored joinery.',
    },
    {
      id: 'bespoke',
      name: 'Bespoke Luxury',
      multiplier: 1.55,
      note: 'Imported stone, artisan hardware & fully custom millwork.',
    },
  ],
  addons: [
    { id: 'cad3d', name: 'Architectural CAD & 3D', rate: 0.05 },
    { id: 'furniture', name: 'Custom Furniture', rate: 0.13 },
    { id: 'lighting', name: 'Lighting & Automation', rate: 0.08 },
    { id: 'supervision', name: 'Turnkey Site Supervision', rate: 0.06 },
  ],
  // Indicative base rate per sq.ft. in INR, per selected service
  rates: {
    'Architectural Design': 190,
    'Interior Design': 950,
    '3D Visualization': 130,
    'Space Planning & Layout': 150,
    'Construction & Civil Works': 2350,
    'Renovations & Modernization': 1650,
    'Project Management': 340,
    'Turnkey Solutions': 3400,
  } as Record<string, number>,
  // Design & engineering share of the allocation bar
  designShare: {
    'Architectural Design': 82,
    'Interior Design': 62,
    '3D Visualization': 90,
    'Space Planning & Layout': 85,
    'Construction & Civil Works': 22,
    'Renovations & Modernization': 32,
    'Project Management': 72,
    'Turnkey Solutions': 26,
  } as Record<string, number>,
}

export interface OngoingRender {
  id: string
  image: string
  room: string
  title: string
  detail: string
  zone: 'Foyer' | 'Living' | 'Kitchen & Dining' | 'Bedrooms'
}

export const ONGOING_PROJECT = {
  title: 'Signature Residence — Ongoing Project',
  status: 'In Execution',
  kicker: 'ONGOING PROJECT — CURRENTLY IN EXECUTION',
  scope: 'Residential Interiors · LXY Studio',
  summary:
    'A private residence currently in execution by LXY Studio — warm ivory walls, arched fluted-glass partitions, cane and teak joinery, carved sacred screens and softly sculpted bedrooms, carried from approved renders to site.',
} as const

export const ONGOING_RENDERS: OngoingRender[] = [
  { id: 'r00', image: '/images/ongoing/render-000.jpg', room: 'Foyer', zone: 'Foyer', title: 'Foyer & Krishna Relief Pooja Niche', detail: 'Recessed pooja niche with a Krishna relief panel, floating teak console and a stepped teak-and-cane shoe cabinet.' },
  { id: 'r01', image: '/images/ongoing/render-001.jpg', room: 'Living Room', zone: 'Living', title: 'Living Room with Arched Glass Partition', detail: 'Curved bouclé sofa and ottoman beside black-framed arched fluted-glass screens, a floating TV console and an arched display niche.' },
  { id: 'r02', image: '/images/ongoing/render-002.jpg', room: 'Living Room', zone: 'Living', title: 'Living Room TV Wall & Cane Console', detail: 'Wall-mounted television above a floating cane-fronted console, with the arched fluted-glass partition opening to the kitchen.' },
  { id: 'r03', image: '/images/ongoing/render-003.jpg', room: 'Living Room', zone: 'Living', title: 'Living Lounge, Arched Niches & Mandir Screen', detail: 'Curved bouclé seating set against arched niches with walnut shelves, beside the carved mandir screen with brass bells.' },
  { id: 'r04', image: '/images/ongoing/render-004.jpg', room: 'Kitchen', zone: 'Kitchen & Dining', title: 'Kitchen with Walnut-Fluted Island', detail: 'Ivory cabinetry, fluted-glass uppers and a dark stone backsplash, with a marble-topped island wrapped in fluted walnut.' },
  { id: 'r05', image: '/images/ongoing/render-005.jpg', room: 'Dining', zone: 'Kitchen & Dining', title: 'Dining Area with Cane Pendant', detail: 'Marble dining table on a brass base beneath a cane pendant, framed by the arched fluted-glass partition.' },
  { id: 'r06', image: '/images/ongoing/render-006.jpg', room: 'Bedroom', zone: 'Bedrooms', title: 'Bedroom with Fluted Walnut Headboard Wall', detail: 'Curved upholstered headboard set into a fluted walnut dado with a concealed cove light, dressed in warm taupe linen.' },
  { id: 'r07', image: '/images/ongoing/render-007.jpg', room: 'Bedroom', zone: 'Bedrooms', title: 'Bedroom with Oak Wardrobe', detail: 'The fluted headboard wall and integrated bedside ledges viewed from the wardrobe side, with full-height oak shutters.' },
  { id: 'r08', image: '/images/ongoing/render-008.jpg', room: 'Bedroom', zone: 'Bedrooms', title: 'Cane Wardrobe & Arched Dressing Mirror', detail: 'Floor-to-ceiling wardrobe with arched cane panels, paired with a backlit arched dressing mirror and woven pendant.' },
  { id: 'r09', image: '/images/ongoing/render-009.jpg', room: 'Master Bedroom', zone: 'Bedrooms', title: 'Master Bedroom with Palm Mural Arch', detail: 'Scalloped bouclé bed set within a timber-edged arch of painted palms, under a marble-finished coffered ceiling.' },
  { id: 'r10', image: '/images/ongoing/render-010.jpg', room: 'Master Bedroom', zone: 'Bedrooms', title: 'Master Bedroom TV Wall & Arched Mirror', detail: 'Floating cane-fronted media console beneath the television, with a backlit arched mirror and brass picture light.' },
  { id: 'r11', image: '/images/ongoing/render-011.jpg', room: 'Master Bedroom', zone: 'Bedrooms', title: 'Master Bedroom Wardrobe & Curved Console', detail: 'Arched cane wardrobe doors with brass handles, a curved floating console and the palm mural arch behind the bed.' },
  { id: 'r12', image: '/images/ongoing/render-012.jpg', room: 'Master Bedroom', zone: 'Bedrooms', title: 'Master Bedroom Suite Overview', detail: 'A wide view across the suite: floating media console, arched mirror, cane wardrobe and the palm-mural headboard arch.' },
  { id: 'r13', image: '/images/ongoing/render-013.jpg', room: 'Guest Bedroom', zone: 'Bedrooms', title: 'Guest Bedroom with Terracotta Headboard', detail: 'Charcoal linen against a rust-toned upholstered headboard with cove lighting, glass pendant lights and coral-study artwork.' },
  { id: 'r14', image: '/images/ongoing/render-014.jpg', room: 'Guest Bedroom', zone: 'Bedrooms', title: 'Guest Bedroom Cane Wardrobe', detail: 'Full-height wardrobe with arched cane panels and brass handles facing the terracotta headboard and upholstered bed.' },
  { id: 'r15', image: '/images/ongoing/render-015.jpg', room: 'Guest Bedroom', zone: 'Bedrooms', title: 'Guest Bedroom from the Entrance', detail: 'The guest bedroom seen from the doorway, with pendant lights, a rounded bedside table and the rust-toned headboard.' },
]
