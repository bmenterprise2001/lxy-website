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
  division: 'Floor 1 — LXY Studio' | 'Floor 2 — LXY Construction'
  divisionShort: string
  image: string
  elevation: string
  description: string
  hotspots: Hotspot[]
}

export const SHOWROOM_SCENES: ShowroomScene[] = [
  {
    number: '01',
    title: 'Executive Bar & Kitchen',
    subtitle: 'Dark walnut, honed stone & moody warm lighting',
    division: 'Floor 1 — LXY Studio',
    divisionShort: 'LXY STUDIO',
    image: '/images/showroom-01.jpg',
    elevation: 'F.L. +0.150 M',
    description: 'A social heart built around honest joinery, stone and a considered lighting layer.',
    hotspots: [
      {
        id: 's1a',
        x: 46,
        y: 66,
        name: 'Solid Teak Island',
        category: 'Bespoke Millwork',
        material: 'Hand-oiled Burma Teak / honed stone counter',
        specs: '3.2 m run · integrated storage · concealed Task Lighting',
        indicativePrice: '₹4.5 L – ₹7.5 L',
      },
      {
        id: 's1b',
        x: 72,
        y: 32,
        name: 'Brushed Brass Pendant Cluster',
        category: 'Lighting Detail',
        material: 'Hand-cast brushed brass / warm 2700K',
        specs: '3-drop cluster · dimmable · custom canopy',
        indicativePrice: '₹85,000 – ₹1.6 L',
      },
    ],
  },
  {
    number: '02',
    title: 'Terracotta Lounge',
    subtitle: 'Warm rust walls, curved silhouettes & patinated metal',
    division: 'Floor 1 — LXY Studio',
    divisionShort: 'LXY STUDIO',
    image: '/images/showroom-02.jpg',
    elevation: 'F.L. +0.000 M',
    description: 'Tactile lime plaster and soft curves create a quiet, sun-warmed retreat.',
    hotspots: [
      {
        id: 's2a',
        x: 34,
        y: 68,
        name: 'Curved Bouclé Lounge Chair',
        category: 'Bespoke Furniture',
        material: 'Solid walnut frame / ivory bouclé upholstery',
        specs: '820 mm W · hand-finished frame · 6-week fabrication',
        indicativePrice: '₹1.2 L – ₹2.1 L',
      },
      {
        id: 's2b',
        x: 76,
        y: 44,
        name: 'Lime Plaster & Terracotta Wall',
        category: 'Surface Craft',
        material: 'Kutch clay & hand-trowelled lime finish',
        specs: 'Breathable matte coat · 3-layer mineral application',
        indicativePrice: '₹280 – ₹450 / sq.ft.',
      },
    ],
  },
  {
    number: '03',
    title: 'Signature Living Room',
    subtitle: 'Alabaster walls, stone fireplace & indoor greens',
    division: 'Floor 1 — LXY Studio',
    divisionShort: 'LXY STUDIO',
    image: '/images/showroom-03.jpg',
    elevation: 'F.L. +0.000 M',
    description: 'Calm volumes, generous daylight and a sculptural focal wall for everyday living.',
    hotspots: [
      {
        id: 's3a',
        x: 48,
        y: 62,
        name: 'Modular Low-Profile Sofa',
        category: 'Bespoke Furniture',
        material: 'Kiln-dried teak base / performance linen',
        specs: '3.6 m L-shape · modular chaise · custom cushion density',
        indicativePrice: '₹2.8 L – ₹4.8 L',
      },
      {
        id: 's3b',
        x: 20,
        y: 40,
        name: 'Italian Marble Console',
        category: 'Stone & Joinery',
        material: 'Silver travertine / fluted walnut panel',
        specs: '1600 × 400 × 820 mm · book-matched top',
        indicativePrice: '₹1.4 L – ₹2.6 L',
      },
    ],
  },
  {
    number: '04',
    title: 'Master Suite',
    subtitle: 'Amber glow, fluted wood panelling & soft textiles',
    division: 'Floor 1 — LXY Studio',
    divisionShort: 'LXY STUDIO',
    image: '/images/showroom-04.jpg',
    elevation: 'F.L. +3.200 M',
    description: 'A layered private sanctuary with warm timber, quiet lighting and tailored storage.',
    hotspots: [
      {
        id: 's4a',
        x: 52,
        y: 70,
        name: 'Platform Bed in Fluted Walnut',
        category: 'Bespoke Furniture',
        material: 'American Walnut / hand-oiled joinery',
        specs: 'King 2000 × 2100 mm · integrated cove lighting',
        indicativePrice: '₹1.8 L – ₹3.2 L',
      },
      {
        id: 's4b',
        x: 80,
        y: 42,
        name: 'Fluted Walnut Wall Panel',
        category: 'Architectural Joinery',
        material: 'Vertical fluted walnut / brass inlay trim',
        specs: 'Full-height panelling · acoustic backing · matte oil',
        indicativePrice: '₹950 – ₹1,650 / sq.ft.',
      },
    ],
  },
  {
    number: '05',
    title: 'Turnkey Civil & Facade Showcase',
    subtitle: 'Modern Ahmedabad villa structure by LXY Construction',
    division: 'Floor 2 — LXY Construction',
    divisionShort: 'LXY CONSTRUCTION',
    image: '/images/showroom-05.jpg',
    elevation: 'F.L. +0.000 M · G+1',
    description:
      'Structure, facade, services and landscape coordinated by one civil team — built for the Gujarat climate.',
    hotspots: [
      {
        id: 's5a',
        x: 50,
        y: 58,
        name: 'Architectural Concrete & Stone Facade',
        category: 'Civil & Envelope',
        material: 'Exposed structural concrete / Jaisalmer limestone cladding',
        specs: 'Deep shade fins · weather-resistant sealant · thermal breaks',
        indicativePrice: '₹2,400 – ₹3,600 / sq.ft.',
      },
      {
        id: 's5b',
        x: 24,
        y: 42,
        name: 'Full-Height Glazing System',
        category: 'Facade Engineering',
        material: 'Low-E double glazing / anodised aluminium frames',
        specs: 'Up to 3.0 m panels · SSG detailing · rain-screen junction',
        indicativePrice: '₹850 – ₹1,400 / sq.ft.',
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
      'A representative concept for a climate-responsive family villa organised around a planted central court, balancing private quiet zones with generous spaces for gathering.',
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
      'A representative interior concept using warm alabaster surfaces, fluted timber and tailored furniture to bring calm and continuity to a double-height city penthouse.',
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
      'A representative workplace concept pairing disciplined meeting rooms with a warm hospitality-grade reception and collaborative lounge.',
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
      'A representative weekend-home concept shaped by deep verandahs, local stone and shaded outdoor rooms suited to the Saurashtra climate.',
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
      'A representative showroom and studio concept demonstrating modular joinery, custom lighting and material samples in a gallery-like setting.',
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
