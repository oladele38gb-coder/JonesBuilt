import { ServiceItem, ReviewItem, StepItem } from '../types';

export const IMAGES = {
  // Active Australian building site
  heroBuilding: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop',
  // Timber framing construction detail
  firstFix: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
  // Outdoor patio roof/timber build
  pergolas: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
  // Modern home exterior with timber panel cladding
  cladding: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop',
  // Outdoor entertainment timber deck
  decks: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop',
  // Contractor repairs on site
  maintenance: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=800&auto=format&fit=crop',
  // Founder portrait
  lukeJones: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
  // Construction team review planning
  processBuilding: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=1000&auto=format&fit=crop',
};

export const LOGO_PARTNERS = [
  { name: 'Adelaide Steel', icon: 'shield' },
  { name: 'Boral Concrete', icon: 'sun' },
  { name: 'SA Timber Suppliers', icon: 'layers' },
  { name: 'AusBuild Standards', icon: 'sparkles' },
  { name: 'SA Trade Alliance', icon: 'zap' },
  { name: 'EcoConstruct SA', icon: 'waves' },
];

export const WORK_STEPS: StepItem[] = [
  {
    id: 1,
    icon: 'chat',
    title: 'Project Consultation & Requirements Assessment',
    description: 'We discuss your building goals, architectural plans, and custom specifications to align on the project scope and budget requirements.',
  },
  {
    id: 2,
    icon: 'search',
    title: 'Site Inspection & Feasibility Review',
    description: 'Our trade experts conduct an on-site evaluation in Adelaide to assess ground conditions, structural requirements, and local council regulations.',
  },
  {
    id: 3,
    icon: 'sliders',
    title: 'Costing, Design & Scheduling',
    description: 'We formulate a transparent, itemised costing breakdown and plan out the construction phases, timelines, and material sourcing schedules.',
  },
  {
    id: 4,
    icon: 'document',
    title: 'Construction & Quality Monitoring',
    description: 'Our certified builders carry out the structural work under strict engineering standards, maintaining a safety-first culture and regular inspections.',
  },
  {
    id: 5,
    icon: 'handshake',
    title: 'Final Inspection & Project Handover',
    description: 'We perform a thorough walkthrough and quality check, ensuring all work matches Australian building codes before handing over the finished space.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-1',
    title: 'First and Second Fix Carpentry',
    category: 'fix',
    image: IMAGES.firstFix,
    features: ['Timber Wall Framing', 'Roof Truss Installation', 'Skirting & Architraves', 'Door & Window Hanging'],
    description: 'Precision structural groundwork and final finish carpentry to establish strong, functional foundations and premium interior finishes.',
    longDescription: 'First fix carpentry covers the essential structural skeleton of your building: wall framing, floor joists, ceiling frames, and roof truss installations built to rigid structural engineering standards. Second fix focuses on the highly visible finishing details: hanging doors, fitting timber skirtings, architraves, custom mouldings, shelving, and ironmongery. Our attention to precision ensures straight lines, flush joints, and doors that swing perfectly for decades.',
  },
  {
    id: 'service-2',
    title: 'Custom Outdoor Pergolas',
    category: 'pergolas',
    image: IMAGES.pergolas,
    features: ['Timber & Steel Framing', 'Freestanding & Attached Layouts', 'Polycarbonate & Insulated Roofing', 'Weatherproof Detailing'],
    description: 'Bespoke pergolas and outdoor entertaining shelters designed to expand your living space and withstand South Australian weather.',
    longDescription: 'Enjoy the ultimate Australian outdoor lifestyle with a custom-engineered pergola tailored to your backyard layout. We construct durable freestanding and attached structures using high-grade treated pine, Australian hardwoods, or modern steel frames. Combined with weather-resistant finishes and roofing materials (including insulated cladding or heat-reflective polycarbonate), our pergolas provide year-round comfort, architectural appeal, and lasting value.',
  },
  {
    id: 'service-3',
    title: 'Architectural Cladding',
    category: 'cladding',
    image: IMAGES.cladding,
    features: ['Linear & Matrix Boards', 'Timber Weatherboards', 'Enhanced Thermal Insulation', 'Modern Texture Finishes'],
    description: 'Premium exterior cladding installations that enhance insulation, prevent moisture damage, and modernise facade design.',
    longDescription: 'Protect and modernise your property with our professional cladding services. We install high-performance architectural systems, including timber weatherboards, fibre cement boards, composite systems, and metal panels. Engineered to meet strict Australian thermal and wind load standards, our cladding wraps your structure in a durable barrier that improves fire safety, boosts insulation rating, and delivers a sleek, contemporary exterior profile.',
  },
  {
    id: 'service-4',
    title: 'Structural Timber Decks',
    category: 'decks',
    image: IMAGES.decks,
    features: ['Hardwood & Composite decking', 'Heavy-duty Subframe Engineering', 'Custom Stairs & Handrails', 'Oil & Protective Coatings'],
    description: 'Strong, beautiful outdoor decking platforms engineered for safety, heavy traffic, and modern entertainment.',
    longDescription: 'We specialise in building timber decking platforms that integrate seamlessly with your outdoor area. Using premium Australian timbers like Jarrah, Spotted Gum, and Blackbutt, or low-maintenance engineered composite decking, we construct robust subframes engineered to handle active South Australian entertaining. Every deck is finished with protective coatings to guard against sun exposure and moisture, ensuring safety and visual appeal.',
  },
  {
    id: 'service-5',
    title: 'Property Maintenance & Repairs',
    category: 'maintenance',
    image: IMAGES.maintenance,
    features: ['Rotten Timber Replacement', 'Structural Upgrade Work', 'General Carpentry Repairs', 'Water Damage Renovation'],
    description: 'Reliable repair, renovation, and upgrade services to preserve structural integrity and keep your property in peak condition.',
    longDescription: 'Ensure the longevity of your home or commercial structure with our comprehensive maintenance and repair services. We address structural wear, dry rot, termites, weathering, and architectural damage quickly and efficiently. From replacing damaged decking subframes and rotten pergola posts to upgrading structural wall segments and completing interior carpentry repairs, our team delivers long-term solutions using standard building practices.',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    clientName: 'Julian H.',
    company: 'Norwood Residential',
    role: 'Homeowner',
    rating: 5,
    text: 'JonesBuilt built a custom timber deck and pergola for our Norwood backyard. Luke and his team were direct, highly professional, and did not cut corners. The framing is rock solid and the finish is immaculate. Highly recommended in Adelaide.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'rev-2',
    clientName: 'Elena Rostova',
    company: 'Apex Commercial SA',
    role: 'Project Lead',
    rating: 5,
    text: 'Outstanding structural carpentry work. We contracted JonesBuilt for first-fix framing and external cladding on a modern duplex project in Glenelg. Their compliance with engineering layouts and focus on site safety was exemplary.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'rev-3',
    clientName: 'David K.',
    company: 'Kensington Renovations',
    role: 'Builder & Developer',
    rating: 5,
    text: 'We regularly use Luke and the JonesBuilt crew for structural maintenance and cladding work across our residential portfolio. They provide honest pricing, clean handovers, and reliable craftsmanship.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  },
];
