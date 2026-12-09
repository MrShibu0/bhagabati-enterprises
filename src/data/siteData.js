export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const KEY_METRICS = [
  {
    value: '15+',
    label: 'Years of Excellence',
    sublabel: 'In-House Architects & Civil Engineers',
  },
  {
    value: '40+',
    label: 'Landmark Projects',
    sublabel: 'Designed & Built Under One Roof',
  },
  {
    value: '100%',
    label: 'Structural & MEP Compliance',
    sublabel: 'IS-Code, Seismic & Schedule Audits',
  },
  {
    value: 'RERA',
    label: 'Certified & COA Licensed',
    sublabel: 'Direct Engineer Site Supervision',
  },
];

export const CORE_VALUES = [
  {
    title: 'Integrated Architectural & Engineering Rigor',
    description:
      'Our in-house COA-licensed architects, structural engineers, and MEP specialists collaborate from concept sketches to final handover.',
  },
  {
    title: 'Direct Engineer Site Supervision',
    description:
      'Every pour, rebar cage, and MEP conduit is inspected daily by full-time senior civil engineers—never delegated to unverified subcontractors.',
  },
  {
    title: 'Transparent BOQ & Zero Hidden Costs',
    description:
      'Clear milestone schedules, itemized Bills of Quantities (BOQ), and laboratory-tested concrete certifications shared openly with every client.',
  },
];

export const ENGINEERING_TEAM = [
  {
    id: 'principal-architects',
    role: 'Principal Architects',
    badge: 'COA Registered · Master Planners',
    iconName: 'Compass',
    leadCount: '12+ In-House Architects',
    summary:
      'Shaping timeless facades and luminous interiors where classical proportion meets modern spatial efficiency.',
    responsibilities: [
      'Bespoke concept design & photorealistic 3D elevations',
      '100% Vastu-compliant floor plates & solar orientation',
      'Natural cross-ventilation, acoustic zoning & interior aesthetics',
      'Statutory municipal sanction & BIM clash-free coordination',
    ],
  },
  {
    id: 'senior-civil-engineers',
    role: 'Senior Civil Engineers',
    badge: 'Geotechnical & Site Execution',
    iconName: 'HardHat',
    leadCount: '18+ Field Civil Engineers',
    summary:
      'Enforcing millimeter-accurate execution on site from subsoil testing and excavation to final handover.',
    responsibilities: [
      'Geotechnical soil bearing capacity & groundwater testing',
      'Deep pile, raft & isolated foundation engineering execution',
      'Laser-leveled formwork, slump testing & concrete cube audits',
      'Daily on-site quality checklists & vendor material verification',
    ],
  },
  {
    id: 'structural-engineers',
    role: 'Structural Engineers',
    badge: 'IS-Code & Seismic Specialists',
    iconName: 'Layers',
    leadCount: '8+ Structural Designers',
    summary:
      'Engineering multi-generational structural resilience calibrated for seismic safety and column-free spans.',
    responsibilities: [
      'ETABS & STAAD.Pro seismic Zone-IV/V & wind load analysis',
      'Post-tensioned RCC flat slabs & composite steel framing',
      'Fe-550D bar-bending schedules & ductile detailing checks',
      'Non-destructive testing (NDT) & third-party structural peer reviews',
    ],
  },
  {
    id: 'mep-project-engineers',
    role: 'MEP & Project Engineers',
    badge: 'Systems & Schedule Control',
    iconName: 'Cpu',
    leadCount: '14+ MEP & Planning Leads',
    summary:
      'Orchestrating invisible building intelligence, life-safety systems, and zero-delay project delivery.',
    responsibilities: [
      'High-efficiency electrical load distribution & solar microgrids',
      'Hydro-pneumatic plumbing, STP & rainwater harvesting systems',
      'VRV/chiller HVAC thermal balance & NBC fire-fighting networks',
      'Primavera/CPM critical-path scheduling & itemized BOQ tracking',
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Residential', 'Commercial', 'Infrastructure'];

export const PROJECTS = [
  {
    id: 'sovereign-residences',
    title: 'The Sovereign Residences',
    category: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    status: 'Completed',
    area: '4,85,000 sq. ft.',
    image: '/images/project-res-1.jpg',
    year: '2025',
    floors: '28 Storeys (Twin Towers)',
    reraId: 'P02400004819',
    structuralSystem: 'Post-Tensioned RCC Flat Slab, Seismic Zone-II/III Compliant',
    architecturalStyle: 'Neo-Classical Glass & Travertine Monolith',
    supervisionLead: 'In-House Principal Architect & Structural Lead',
    summary:
      'An ultra-luxury high-rise residential sanctuary comprising 96 bespoke sky residences with private elevator foyers, triple-height arrival lobbies, and panoramic landscaped sky decks.',
    architecturalSpecs: [
      '100% Vastu-aligned corner sky residences with three-side cross ventilation',
      'Double-glazed acoustic low-E curtain walling with travertine stone piers',
      'Triple-height Statuario marble arrival atrium & bespoke teakwood joinery',
    ],
    structuralSpecs: [
      'Deep 24m socketed RCC piles with M50 high-strength shear core walls',
      'Post-tensioned 220mm flat slabs enabling column-free 28 ft living spans',
      'Dual-riser pressurized fire hydrants, VRV climate control & STP recycling',
    ],
    specifications: [
      'Double-glazed acoustic low-E facade curtain walling',
      '100% Vastu-aligned floor plates with three-side cross ventilation',
      'Italian Statuario marble foyers & engineered teakwood doors',
      'IGBC Platinum pre-certified rainwater harvesting & solar microgrid',
      'Private temperature-controlled infinity pool & sky clubhouse',
    ],
  },
  {
    id: 'bhagabati-corporate-crest',
    title: 'Bhagabati Corporate Crest',
    category: 'Commercial',
    location: 'Financial District, Bengaluru',
    status: 'Completed',
    area: '6,20,000 sq. ft.',
    image: '/images/project-com-1.jpg',
    year: '2024',
    floors: '22 Storeys + 4 Basement Levels',
    reraId: 'PRM/KA/RERA/1251/446/PR/2109',
    structuralSystem: 'Composite Steel-Concrete Core with Long-Span Column-Free Plates',
    architecturalStyle: 'Contemporary Corporate Brushed Bronze & Blue Glass',
    supervisionLead: 'In-House Commercial Architect & MEP Director',
    summary:
      'A Grade-A flagship commercial headquarters engineered for multinational enterprises, featuring column-free 28,000 sq. ft. floor plates, high-speed destination-control elevators, and a grand civic plaza.',
    architecturalSpecs: [
      'Grand 42-foot travertine civic atrium with sculpted bronze fins',
      '28,000 sq. ft. modular floor plates with 4.1m floor-to-floor clear height',
      'Daylight-optimized double-skin glass facade reducing solar heat gain by 38%',
    ],
    structuralSpecs: [
      'Composite structural steel deck framing over 4-level RCC diaphragm walls',
      'LEED Gold water-cooled chiller HVAC with MERV-14 fresh air handling',
      '24/7 BMS command center, 100% N+1 DG backup & automated smart parking',
    ],
    specifications: [
      'LEED Gold certified HVAC with MERV-14 air filtration',
      '12 high-speed destination-dispatch elevators & 100% DG backup',
      'Grand 42-foot travertine atrium with executive auditorium',
      'Automated multi-level smart parking for 850+ vehicles',
      '24/7 BMS command center with biometric access control',
    ],
  },
  {
    id: 'eastern-skyway-viaduct',
    title: 'Eastern Gateway Viaduct & Interchange',
    category: 'Infrastructure',
    location: 'NH-16 Corridor, Visakhapatnam',
    status: 'Ongoing',
    area: '14.6 Lane-Kilometers',
    image: '/images/project-inf-1.jpg',
    year: 'Est. Q4 2026',
    floors: '6-Lane Elevated Cable-Stayed Span',
    reraId: 'INFRA-NHAI-EPC-2024-118',
    structuralSystem: 'Precast Segmental Box Girder & High-Strength Cable-Stayed Pylons',
    architecturalStyle: 'Monumental Civic Infrastructure with Architectural LED Illumination',
    supervisionLead: 'In-House Chief Structural & Civil Infrastructure Lead',
    summary:
      'A flagship urban mobility corridor and cable-stayed river crossing engineered to decongest port-city arterial traffic while meeting stringent 100-year structural durability benchmarks.',
    architecturalSpecs: [
      'Sculpted twin H-frame concrete pylons with warm architectural dusk LED lighting',
      'Acoustic composite barrier parapets & landscaped riverfront approaches',
      'Seamless multi-modal pedestrian & cycle corridor under elevated decks',
    ],
    structuralSpecs: [
      'M60 marine-grade self-compacting concrete on 42m rock-socketed piles',
      'Precast match-cast segmental box girders with external post-tensioning',
      'Embedded fiber-optic strain sensors & smart storm-water drainage conduits',
    ],
    specifications: [
      'M60 high-performance marine-grade self-compacting concrete',
      'Deep pile foundations reaching 42 meters into hard bedrock',
      'Real-time structural health monitoring fiber-optic strain sensors',
      'Integrated storm-water drainage & acoustic noise barriers',
      'Zero-disruption launched segmental erection methodology',
    ],
  },
  {
    id: 'royal-courtyard-villas',
    title: 'Royal Courtyard Villas',
    category: 'Residential',
    location: 'Koregaon Park Annexe, Pune',
    status: 'Ongoing',
    area: '3,10,000 sq. ft.',
    image: '/images/project-res-2.jpg',
    year: 'Est. Q2 2027',
    floors: '36 Bespoke G+2 Estate Villas',
    reraId: 'P52100051904',
    structuralSystem: 'Monolithic RCC Frame with Thermal Insulated Cavity Walls',
    architecturalStyle: 'Modern Heritage Resort Courtyard Architecture',
    supervisionLead: 'In-House Principal Architect & Senior Civil Lead',
    summary:
      'A gated enclave of 36 independent sanctuary villas arranged around private water courts, cantilevered verandas, and lush indigenous avenue gardens.',
    architecturalSpecs: [
      'Cantilevered 10 ft verandas overlooking sunken water courts & private pools',
      'Natural sandstone cladding & Burma teak louvers calibrated for afternoon shade',
      'Vastu-planned double-height family living pavilions & roof terraces',
    ],
    structuralSpecs: [
      'Seismic Zone-III ductile RCC frame with AAC insulated cavity masonry',
      'Crystalline integral waterproofing across pool shells & basement lounges',
      'Subterranean 3-phase cabling, heat-pump hot water & KNX smart automation',
    ],
    specifications: [
      '6,500 to 9,200 sq. ft. bespoke villa footprints on private plots',
      'Private plunge pools, sunken courtyards & home automation',
      'Natural sandstone cladding & Burma teak architectural louvers',
      'Underground utilities with EV fast-charging ready bays',
      'Exclusive residents-only heritage pavilion & wellness spa',
    ],
  },
  {
    id: 'aurelia-trade-square',
    title: 'Aurelia Trade & Retail Square',
    category: 'Commercial',
    location: 'GIFT City Approach, Ahmedabad',
    status: 'Completed',
    area: '4,10,000 sq. ft.',
    image: '/images/project-com-2.jpg',
    year: '2024',
    floors: '11 Storeys + Luxury Retail Atrium',
    reraId: 'PR/GJ/GANDHINAGAR/GANDHINAGAR/CAA09812',
    structuralSystem: 'Seismic Zone-III Ductile RCC Moment Resisting Frame',
    architecturalStyle: 'Grand Galleria Glass Vault & Limestone Arcade',
    supervisionLead: 'In-House Commercial Architect & MEP Quality Team',
    summary:
      'A curated luxury retail boulevard and boutique corporate office destination anchored by a sunlit vaulted atrium and fine-dining courtyard.',
    architecturalSpecs: [
      '18 ft clear double-height luxury retail storefronts along limestone arcades',
      'Daylight-harvesting vaulted skylight atrium with shaded civic promenade',
      'VIP valet arrival portico & landscaped sunken dining amphitheater',
    ],
    structuralSpecs: [
      'Seismic Zone-III ductile RCC frame engineered for 10m retail column grids',
      'NBC 2016 Class-A fire compartmentalization & smoke-evacuation shafts',
      'Sub-metered smart HVAC, greywater recycling & dual-source transformer yard',
    ],
    specifications: [
      'Double-height luxury flagship retail storefronts (18 ft clear)',
      'Daylight-harvesting skylight atrium with climate-controlled promenade',
      'Dedicated VIP valet drop-off and landscaped civic amphitheater',
      'Fire & life safety architecture exceeding NBC 2016 standards',
      'Intelligent energy metering and greywater recycling plant',
    ],
  },
  {
    id: 'smart-logistics-corridor',
    title: 'Bhubaneswar Civic Expressway & Hub',
    category: 'Infrastructure',
    location: 'Khordha–Cuttack Ring Sector, Odisha',
    status: 'Completed',
    area: '22.4 Lane-Kilometers',
    image: '/images/project-inf-2.jpg',
    year: '2023',
    floors: '8-Lane Grade-Separated Cloverleaf',
    reraId: 'INFRA-PWD-OD-2021-042',
    structuralSystem: 'Reinforced Earth Retaining Walls & Rigid Pavement Concrete',
    architecturalStyle: 'Precision Civil Interchange & Smart Mobility Corridor',
    supervisionLead: 'In-House Senior Civil & Project Planning Team',
    summary:
      'A multi-level grade-separated expressway interchange and logistics arterial link designed for heavy-axle freight efficiency and cyclone-resilient drainage.',
    architecturalSpecs: [
      'Geometric cloverleaf flyover alignment minimizing urban land footprint',
      '32,000+ native avenue trees creating green acoustic buffer corridors',
      'High-mast solar LED highway illumination across all interchange ramps',
    ],
    structuralSpecs: [
      'Heavy-axle Pavement Quality Concrete (PQC) rated for 30-year service life',
      'Mechanically stabilized reinforced earth (MSE) retaining abutments',
      'Cyclone-resilient subterranean storm drains & utility fiber ducts',
    ],
    specifications: [
      'Cyclone-resilient high-mast solar highway lighting network',
      'Pavement Quality Concrete (PQC) engineered for 30-year service life',
      'Dedicated subterranean utility ducts for fiber & power lines',
      '32,000+ native avenue trees planted along green buffer embankments',
      'Delivered 4 months ahead of scheduled commissioning milestone',
    ],
  },
];

export const SERVICES = [
  {
    id: 'architectural-planning',
    title: 'Architectural Planning & 3D Elevation',
    iconName: 'Compass',
    description:
      'In-house COA-licensed architects deliver Vastu-compliant spatial layouts, photorealistic 3D BIM elevations, daylight studies, and municipal sanction drawings.',
    highlight: 'In-House Principal Architects',
  },
  {
    id: 'civil-structural-engineering',
    title: 'Civil & Structural Engineering',
    iconName: 'Layers',
    description:
      'Geotechnical soil testing, deep foundation engineering, seismic Zone-IV/V load analysis, and precision RCC or composite steel framing under direct engineer oversight.',
    highlight: 'Seismic & Load Certified',
  },
  {
    id: 'mep-quality-control',
    title: 'MEP & Quality Control',
    iconName: 'Cpu',
    description:
      'Integrated electrical load design, hydro-pneumatic plumbing, VRV/HVAC systems, fire safety, and 72-point on-site cube, steel, and NDT quality audits.',
    highlight: '72-Point QC & MEP Audits',
  },
  {
    id: 'residential-luxury',
    title: 'Residential Luxury Apartments',
    iconName: 'Building2',
    description:
      'Signature high-rise condominiums and gated villa communities crafted with expansive floor plates, acoustic privacy, and resort-caliber amenities.',
    highlight: 'Bespoke Sky & Villa Living',
  },
  {
    id: 'commercial-complexes',
    title: 'Commercial Complexes',
    iconName: 'Landmark',
    description:
      'Grade-A corporate towers, luxury retail gallerias, and business parks engineered for operational efficiency, brand prestige, and green certification.',
    highlight: 'LEED & IGBC Grade-A Specs',
  },
  {
    id: 'turnkey-construction',
    title: 'Turnkey Construction',
    iconName: 'HardHat',
    description:
      'End-to-end design-build execution covering soil testing, structural engineering, procurement, civil works, MEP integration, and final commissioning.',
    highlight: 'Single-Point Accountability',
  },
  {
    id: 'interior-architecture',
    title: 'Interior Architecture',
    iconName: 'PenTool',
    description:
      'Turnkey luxury spatial design featuring custom millwork, Italian stone curation, architectural lighting, and bespoke executive fit-outs.',
    highlight: 'Tailored Material Curation',
  },
  {
    id: 'renovation-restoration',
    title: 'Renovation & Restoration',
    iconName: 'Hammer',
    description:
      'Structural retrofitting, heritage facade conservation, and adaptive reuse upgrades that elevate aging assets to modern safety and luxury standards.',
    highlight: 'Structural Strengthening & NDT',
  },
  {
    id: 'land-development',
    title: 'Land Development',
    iconName: 'MapPin',
    description:
      'Master-planned township plotting, subterranean utilities, paved arterial roads, storm-water engineering, and statutory RERA layout approvals.',
    highlight: 'Master-Planned Infrastructure',
  },
];

export const QUALITY_PILLARS = [
  {
    number: '01',
    title: 'Direct Engineer Supervision',
    iconName: 'HardHat',
    description:
      'Dedicated full-time Senior Civil, Structural, and MEP Engineers oversee daily rebar tying, shuttering alignment, concrete pouring, and conduit routing on every site.',
    badge: 'Full-Time In-House Site Leads',
  },
  {
    number: '02',
    title: 'Structural Safety Audits',
    iconName: 'ShieldCheck',
    description:
      'Mandatory 7-day and 28-day concrete cube compressive tests, Fe-550D steel tensile batch verification, ultrasonic NDT scans, and seismic Zone-IV/V peer reviews.',
    badge: '72-Point NDT & Safety Checks',
  },
  {
    number: '03',
    title: 'Architectural & Vastu Precision',
    iconName: 'Compass',
    description:
      'Every floor plate is drafted by our Principal Architects to harmonize Vastu Shastra principles with natural cross-ventilation, daylighting, and zero-waste circulation.',
    badge: 'COA-Licensed Spatial Design',
  },
  {
    number: '04',
    title: 'Transparent BOQ Pricing',
    iconName: 'FileCheck2',
    description:
      'Itemized line-by-line Bills of Quantities (BOQ), brand-locked material schedules, and engineer-certified milestone billing ensure complete financial clarity with zero surprises.',
    badge: 'Itemized BOQ · Zero Escalation',
  },
];

export const DESIGN_PACKAGE_RATE_PER_SQFT = 125;

export const ESTIMATOR_TIERS = {
  Standard: {
    name: 'Standard',
    ratePerSqFt: 1950,
    timelineMonths: '10 – 12 Months',
    tagline: 'Enduring RCC structure with refined modern finishes',
    specs: [
      'Fe-550D TMT steel & M25 grade concrete',
      'Double-charged vitrified flooring & branded sanitaryware',
      'Powder-coated aluminum fenestration & weather-shield exterior',
    ],
  },
  Premium: {
    name: 'Premium',
    ratePerSqFt: 2650,
    timelineMonths: '12 – 16 Months',
    tagline: 'Elevated architectural detailing & curated imported materials',
    specs: [
      'M30 grade concrete with advanced waterproofing membrane',
      'Composite Italian marble living areas & teakwood main doors',
      'Concealed VRV/split AC piping & smart modular electricals',
    ],
  },
  Luxury: {
    name: 'Luxury',
    ratePerSqFt: 3650,
    timelineMonths: '16 – 22 Months',
    tagline: 'Bespoke royal craftsmanship, automation & statement facades',
    specs: [
      'Post-tensioned architectural spans & double-glazed acoustic glass',
      'Book-matched Statuario marble, Burma teak & designer fixtures',
      'Full KNX home automation, solar integration & bespoke lighting',
    ],
  },
};

export const COMPANY_CONTACT = {
  name: 'Bhagabati Enterprises',
  tagline: 'Crafting Landmarks of Timeless Elegance & Structural Excellence',
  addressLine1: 'Bhagabati Chambers, Plot 42, Diplomatic Enclave',
  addressLine2: 'Banjara Hills, Hyderabad – 500034, India',
  phone: '+91 40 2335 8900',
  mobile: '+91 98490 74200',
  email: 'concierge@bhagabatienterprises.com',
  hours: 'Mon – Sat: 9:30 AM – 6:30 PM IST',
  reraReg: 'TSRERA/DEV/2018/009412',
};
