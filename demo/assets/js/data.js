/* Foundrio demo content.
   Stands in for the Sanity content model in the plan (siteSettings, project,
   category, service, teamMember, testimonial). Everything here is DEMO
   content: replace with real, verified data before launch. */
window.FDATA = {
  settings: {
    name: 'Foundrio Design & Consultant',
    phone: '+880 1X00-000000',
    phoneHref: '+8801000000000',
    whatsapp: '8801000000000',
    messenger: 'foundrio',
    email: 'info@foundrio-bd.com',
    address: 'House 00, Road 00, Gulshan, Dhaka 1212, Bangladesh',
    office: { lat: 23.7925, lng: 90.4078 },
    hours: 'Saturday – Thursday, 10:00 am – 7:00 pm',
    loginUrl: 'https://managements.foundrio-bd.com',
    farUrl: 'https://far-calculator-eta.vercel.app/',
    socials: { facebook: '#', linkedin: '#', instagram: '#', youtube: '#' },
    // Global stats: defined ONCE here (plan: fixes the mismatched numbers on the old site).
    // Demo values — replace with verified figures before launch.
    stats: [
      { value: '120+', label: 'Projects delivered' },
      { value: '12', label: 'Years in practice' },
      { value: '28', label: 'Architects, engineers and site staff' },
      { value: '3', label: 'Service lines under one roof' }
    ]
  },

  categories: ['Residential', 'Commercial', 'Mixed use', 'Interior', 'Religious', 'Infrastructure'],
  statuses: ['Completed', 'Ongoing', 'Concept'],
  budgets: ['Under ৳1 crore', '৳1–3 crore', '৳3–10 crore', 'Over ৳10 crore', 'Not sure yet'],

  lines: [
    {
      slug: 'design', title: 'Design', page: 'services-design.html',
      tagline: 'Architecture, interiors and visualisation, built on what your plot allows.',
      intro: 'Every design starts with a feasibility check against DAP 2022–2035 and the 2025 Building Rules, so the drawings we hand RAJUK are drawings that get approved.',
      services: [
        { title: 'Feasibility & FAR assessment', text: 'Area FAR, Road FAR, coverage and setbacks for your exact plot, with a written buildable-area report.', items: ['DAP block and zone check', 'Buildable floor area and storeys', 'Road-widening and surrender compensation'], link: { label: 'Try the free FAR calculator', far: true } },
        { title: 'Architectural design', text: 'Homes, apartment buildings, offices and mixed-use schemes, from concept to construction drawings.', items: ['Concept and massing options', 'RAJUK submission drawings', 'Working and construction drawings'] },
        { title: 'Interior design', text: 'Layouts, finishes, lighting and joinery for homes, offices, showrooms and hospitality.', items: ['Space planning', 'Material and lighting design', 'Site coordination'] },
        { title: '3D visualisation', text: 'Photoreal renders, walkthroughs and construction-sequence animations for sales and approvals.', items: ['Exterior and interior renders', 'Walkthrough video', 'Construction sequence'] },
        { title: 'RAJUK approvals', text: 'Land-use clearance, drawing submission and follow-up until the permit is issued.', items: ['Land-use clearance', 'Building permit file', 'Follow-up and corrections'] }
      ]
    },
    {
      slug: 'developments', title: 'Developments', page: 'services-developments.html',
      tagline: 'Joint-venture development with landowners, from agreement to handover.',
      intro: 'Landowners keep their land and receive finished apartments. We handle design, approvals, construction and sales, with progress you can follow on the project page.',
      services: [
        { title: 'Landowner joint venture', text: 'Transparent share ratios based on the buildable area your land actually allows.', items: ['Free land assessment', 'Share-ratio proposal', 'Registered agreement'] },
        { title: 'Project management', text: 'One accountable team for budget, programme and contractors.', items: ['Cost plan and schedule', 'Contractor procurement', 'Monthly progress reports'] },
        { title: 'Construction', text: 'Structure, finishing and MEP installation under our own site engineers.', items: ['Site supervision', 'Quality checks at every pour', 'Safety management'] },
        { title: 'Sales & handover', text: 'Brochures, buyer visits, documentation and a clean handover.', items: ['Brochures and floor plans', 'Buyer documentation', 'Handover inspection'] }
      ]
    },
    {
      slug: 'engineering', title: 'Engineering', page: 'services-engineering.html',
      tagline: 'Structural, MEP, geotechnical and transport engineering.',
      intro: 'Our engineers design the structure and services of every Foundrio building, and take on stand-alone studies such as soil investigation and traffic impact assessment.',
      services: [
        { title: 'Structural design', text: 'Reinforced-concrete and steel structures designed to BNBC 2020.', items: ['Structural analysis and design', 'Foundation design', 'Retrofit assessment'] },
        { title: 'MEP design', text: 'Electrical, plumbing, fire and HVAC systems coordinated with the architecture.', items: ['Electrical and lighting', 'Plumbing and drainage', 'Fire safety and HVAC'] },
        { title: 'Geotechnical investigation', text: 'Soil tests and reports that set the foundation design.', items: ['Bore logs and SPT', 'Laboratory tests', 'Foundation recommendations'] },
        { title: 'Environment & transportation', text: 'Environmental and traffic impact assessments for approvals.', items: ['Traffic impact assessment (TIA)', 'Environmental assessment', 'Approval support'] }
      ]
    }
  ],

  process: [
    { title: 'Plot check', text: 'Share your plot size, road width and location. We confirm the FAR, coverage and setbacks that apply.' },
    { title: 'Design', text: 'Concept options that use the full permitted area, developed with you into approval drawings.' },
    { title: 'Approvals', text: 'We submit to RAJUK and follow up until the building permit is issued.' },
    { title: 'Build & handover', text: 'Structural and MEP drawings, site supervision and a final inspection before handover.' }
  ],

  team: [
    { slug: 'nusrat-karim', name: 'Nusrat Karim', role: 'Principal Architect', dept: 'Leadership', quals: 'B.Arch (BUET), Member IAB', bio: 'Leads design across the studio. Nusrat set up the rule-first process that starts every project with a feasibility check.', linkedin: '#', email: true },
    { slug: 'tanvir-hasan', name: 'Tanvir Hasan', role: 'Head of Engineering', dept: 'Leadership', quals: 'B.Sc. Civil Engineering (BUET), M.Sc. Structural', bio: 'Responsible for structural and MEP design, and for the geotechnical and transport studies the firm delivers.', linkedin: '#', email: true },
    { slug: 'farhana-rahman', name: 'Farhana Rahman', role: 'Director, Developments', dept: 'Leadership', quals: 'MBA (IBA, Dhaka University)', bio: 'Runs joint-venture partnerships with landowners, from the first land assessment to the final handover.', linkedin: '#', email: true },
    { slug: 'arif-chowdhury', name: 'Arif Chowdhury', role: 'Senior Architect', dept: 'Architecture' },
    { slug: 'sadia-islam', name: 'Sadia Islam', role: 'Architect', dept: 'Architecture' },
    { slug: 'rakib-ahmed', name: 'Rakib Ahmed', role: 'Architect', dept: 'Architecture' },
    { slug: 'mehnaz-sultana', name: 'Mehnaz Sultana', role: 'Interior Designer', dept: 'Architecture' },
    { slug: 'imran-hossain', name: 'Imran Hossain', role: '3D Visualiser', dept: 'Architecture' },
    { slug: 'kamrul-hasan', name: 'Kamrul Hasan', role: 'Structural Engineer', dept: 'Engineering' },
    { slug: 'shahana-akter', name: 'Shahana Akter', role: 'Electrical Engineer', dept: 'Engineering' },
    { slug: 'mahmud-alam', name: 'Mahmud Alam', role: 'Geotechnical Engineer', dept: 'Engineering' },
    { slug: 'tahmid-reza', name: 'Tahmid Reza', role: 'Transport Planner', dept: 'Engineering' },
    { slug: 'jahid-mia', name: 'Jahid Mia', role: 'Site Engineer', dept: 'Site' },
    { slug: 'rubel-sarkar', name: 'Rubel Sarkar', role: 'Site Supervisor', dept: 'Site' },
    { slug: 'nasir-uddin', name: 'Nasir Uddin', role: 'Quality Inspector', dept: 'Site' },
    { slug: 'lamia-haque', name: 'Lamia Haque', role: 'Client Relations', dept: 'Admin' },
    { slug: 'sohel-rana', name: 'Sohel Rana', role: 'Accounts', dept: 'Admin' }
  ],

  testimonials: [
    { quote: 'They told us exactly how many floors our plot could carry before we spent anything on drawings. The approval went through on the first submission.', name: 'Homeowner', role: 'Courtyard House, Bashundhara' },
    { quote: 'One team handled the design, the RAJUK file and the site visits. We never had to chase three different consultants.', name: 'Landowner', role: 'Joint venture, Aftabnagar' }
  ],

  projects: [
    {
      slug: 'lakeview-residence', title: 'Lakeview Residence', category: 'Residential', lines: ['design', 'engineering'], status: 'Completed', year: 2025,
      location: 'Gulshan 2, Dhaka', lat: 23.7963, lng: 90.4146, featured: true,
      client: 'Private family', showClient: true, siteAreaKatha: 5, floors: 'B + G + 9', floorsCount: 10, builtUp: 18400,
      facing: 'South', roadWidth: 30, units: 9, basements: 1, parking: 10, rajuk: 'RAJUK-DEMO-2023-0142',
      summary: 'A ten-storey family building facing Gulshan Lake, planned so every apartment gets a south-facing terrace and a view of the water.',
      challenge: 'A narrow 5 katha plot on a 30 ft road, with the owners wanting one full-floor apartment per level and lake views from every living room.',
      solution: 'We pushed the core to the north boundary, stepped the terraces to meet the open-space rule and used deep bronze fins to shade the glazing.',
      impact: 'Approved by RAJUK on the first submission and completed two months ahead of schedule.',
      highlights: [['FAR applied', '4.25'], ['Built-up area', '18,400 sq ft'], ['Approval', 'First submission']],
      team: ['nusrat-karim', 'arif-chowdhury', 'kamrul-hasan', 'jahid-mia'], collaborators: ['Landscape: Green Studio (demo)'], awards: [],
      video: true
    },
    {
      slug: 'courtyard-house-bashundhara', title: 'Courtyard House', category: 'Residential', lines: ['design'], status: 'Completed', year: 2024,
      location: 'Bashundhara R/A, Dhaka', lat: 23.8193, lng: 90.4526, featured: true,
      client: 'Private', showClient: false, siteAreaKatha: 4, floors: 'G + 5', floorsCount: 6, builtUp: 11200,
      facing: 'East', roadWidth: 25, units: 5, basements: 0, parking: 5, rajuk: 'RAJUK-DEMO-2022-0388',
      summary: 'A home for three generations, planned around a central courtyard that brings light and air into every floor.',
      challenge: 'Three households on one plot, each wanting privacy, with the ground floor kept for parking.',
      solution: 'A stacked plan around a shared courtyard, with separate entrances and a family room on the roof.',
      impact: 'The courtyard keeps the core naturally lit and ventilated, cutting daytime lighting loads.',
      highlights: [['Households', '3'], ['Courtyard', '420 sq ft'], ['Floors', 'G + 5']],
      team: ['nusrat-karim', 'sadia-islam', 'mehnaz-sultana'], collaborators: [], awards: []
    },
    {
      slug: 'mirpur-dohs-mixed-use', title: 'Mirpur DOHS Mixed-Use', category: 'Mixed use', lines: ['design', 'developments'], status: 'Ongoing', year: 2026,
      location: 'Mirpur DOHS, Dhaka', lat: 23.8366, lng: 90.3695, featured: true,
      client: 'Joint venture with landowners', showClient: true, siteAreaKatha: 10, floors: 'B + G + 13', floorsCount: 14, builtUp: 46500,
      facing: 'North-east (corner)', roadWidth: 60, units: 24, basements: 1, parking: 26, rajuk: 'RAJUK-DEMO-2024-0921',
      progress: 68, handover: 'June 2027',
      progressNotes: [['Nov 2026', 'Ninth-floor slab cast. Façade mock-up approved.'], ['Aug 2026', 'Podium complete; retail shells handed to tenants for fit-out.'], ['Mar 2026', 'Basement and foundations complete.']],
      summary: 'A corner building with two floors of shops and twelve floors of apartments above, developed in partnership with the landowners.',
      challenge: 'A corner plot with two road frontages and different Road FAR values on each.',
      solution: 'We combined the road FAR values as the 2025 rules allow, placed the retail podium on the busier road and the residential entrance on the quieter one.',
      impact: 'Landowners receive 40% of the finished floor area, worked out from the approved buildable area.',
      highlights: [['Progress', '68%'], ['Apartments', '24'], ['Retail', '2 floors']],
      team: ['farhana-rahman', 'rakib-ahmed', 'kamrul-hasan', 'rubel-sarkar'], collaborators: [], awards: [], video: true
    },
    {
      slug: 'uttara-sector-7-apartments', title: 'Uttara Sector 7 Apartments', category: 'Residential', lines: ['developments', 'engineering'], status: 'Ongoing', year: 2026,
      location: 'Uttara Sector 7, Dhaka', lat: 23.8728, lng: 90.3984,
      client: 'Joint venture', showClient: true, siteAreaKatha: 6, floors: 'G + 9', floorsCount: 10, builtUp: 21600,
      facing: 'South', roadWidth: 40, units: 18, basements: 0, parking: 18, rajuk: 'RAJUK-DEMO-2025-0217',
      progress: 35, handover: 'December 2027',
      progressNotes: [['Oct 2026', 'Third-floor slab cast.'], ['Jun 2026', 'Piling and pile caps complete.']],
      summary: 'Eighteen family apartments on a 40 ft road, two per floor, each with three bedrooms.',
      highlights: [['Progress', '35%'], ['Apartments', '18'], ['Handover', 'Dec 2027']],
      team: ['farhana-rahman', 'tanvir-hasan', 'jahid-mia'], collaborators: [], awards: []
    },
    {
      slug: 'banani-office-building', title: 'Banani Office Building', category: 'Commercial', lines: ['design', 'engineering'], status: 'Concept', year: 2026,
      location: 'Banani, Dhaka', lat: 23.7937, lng: 90.4066, featured: true,
      client: 'Corporate client', showClient: true, siteAreaKatha: 12, floors: 'B2 + G + 14', floorsCount: 15, builtUp: 62000,
      facing: 'West', roadWidth: 60, units: 14, basements: 2, parking: 48, rajuk: 'Pending',
      summary: 'A fifteen-storey office building with a shaded double façade and open floor plates for a single corporate tenant.',
      challenge: 'Full west exposure on a 60 ft road, where afternoon sun would make conventional glazing unworkable.',
      solution: 'A double façade of bronze-finished louvres that cut solar gain while keeping views to the street.',
      highlights: [['Floor plate', '4,100 sq ft'], ['Basements', '2'], ['Parking', '48 cars']],
      team: ['nusrat-karim', 'arif-chowdhury', 'imran-hossain', 'shahana-akter'], collaborators: [], awards: []
    },
    {
      slug: 'dhanmondi-apartment-interior', title: 'Dhanmondi Apartment Interior', category: 'Interior', lines: ['design'], status: 'Completed', year: 2025,
      location: 'Dhanmondi, Dhaka', lat: 23.7461, lng: 90.3742,
      client: 'Private', showClient: false, siteAreaKatha: null, floors: '1 apartment', floorsCount: 1, builtUp: 2650,
      facing: 'North', roadWidth: null, units: 1, basements: 0, parking: 1, rajuk: 'Not required',
      summary: 'A 2,650 sq ft family apartment reworked around a single long living space, with teak joinery and warm, indirect lighting.',
      highlights: [['Area', '2,650 sq ft'], ['Duration', '14 weeks'], ['Joinery', 'Teak']],
      team: ['mehnaz-sultana', 'sadia-islam'], collaborators: [], awards: []
    },
    {
      slug: 'purbachal-community-mosque', title: 'Purbachal Community Mosque', category: 'Religious', lines: ['design', 'engineering'], status: 'Completed', year: 2023,
      location: 'Purbachal, Dhaka', lat: 23.8429, lng: 90.5093,
      client: 'Community trust', showClient: true, siteAreaKatha: 8, floors: 'G + 1', floorsCount: 2, builtUp: 9800,
      facing: 'Qibla-oriented', roadWidth: 40, units: null, basements: 0, parking: 12, rajuk: 'RAJUK-DEMO-2021-0533',
      summary: 'A neighbourhood mosque for 800 worshippers, with a column-free prayer hall and a shaded courtyard for overflow.',
      highlights: [['Capacity', '800'], ['Prayer hall', 'Column-free'], ['Span', '24 m']],
      team: ['nusrat-karim', 'tanvir-hasan', 'kamrul-hasan'], collaborators: [], awards: ['Demo award, 2024']
    },
    {
      slug: 'tongi-link-road-tia', title: 'Tongi Link Road TIA', category: 'Infrastructure', lines: ['engineering'], status: 'Completed', year: 2024,
      location: 'Tongi, Gazipur', lat: 23.8915, lng: 90.4023,
      client: 'Industrial developer', showClient: true, siteAreaKatha: null, floors: '—', floorsCount: 0, builtUp: null,
      facing: '—', roadWidth: 80, units: null, basements: null, parking: null, rajuk: 'Not applicable',
      summary: 'A traffic impact assessment for a new factory access road, including junction design and peak-hour modelling.',
      challenge: 'Heavy goods traffic joining a busy arterial road at shift-change hours.',
      solution: 'Turning-count surveys, junction modelling and a signal-phasing plan with a dedicated truck lane.',
      impact: 'Approved by the road authority with no design changes requested.',
      highlights: [['Survey points', '6'], ['Peak delay cut', '38%'], ['Approval', 'No changes']],
      team: ['tahmid-reza', 'tanvir-hasan'], collaborators: [], awards: []
    },
    {
      slug: 'aftabnagar-joint-venture', title: 'Aftabnagar Joint Venture', category: 'Residential', lines: ['developments'], status: 'Ongoing', year: 2025,
      location: 'Aftabnagar, Dhaka', lat: 23.7680, lng: 90.4460,
      client: 'Landowner partnership', showClient: true, siteAreaKatha: 10, floors: 'G + 9', floorsCount: 10, builtUp: 36000,
      facing: 'North', roadWidth: 30, units: 27, basements: 0, parking: 27, rajuk: 'RAJUK-DEMO-2024-0611',
      progress: 82, handover: 'March 2027',
      progressNotes: [['Nov 2026', 'Façade plaster and window frames complete.'], ['Jul 2026', 'Roof slab cast.']],
      summary: 'Twenty-seven apartments developed with four landowner families, who receive finished homes in the building.',
      highlights: [['Progress', '82%'], ['Apartments', '27'], ['Landowner share', '45%']],
      team: ['farhana-rahman', 'rakib-ahmed', 'rubel-sarkar', 'nasir-uddin'], collaborators: [], awards: []
    },
    {
      slug: 'agrabad-showroom-interior', title: 'Agrabad Showroom', category: 'Interior', lines: ['design'], status: 'Completed', year: 2024,
      location: 'Agrabad, Chattogram', lat: 22.3285, lng: 91.8123,
      client: 'Retail brand', showClient: true, siteAreaKatha: null, floors: '2 floors', floorsCount: 2, builtUp: 5400,
      facing: 'East', roadWidth: null, units: 1, basements: 0, parking: null, rajuk: 'Not required',
      summary: 'A two-level furniture showroom with a double-height display wall and a lighting scheme that changes for evening trade.',
      highlights: [['Area', '5,400 sq ft'], ['Build time', '9 weeks'], ['Levels', '2']],
      team: ['mehnaz-sultana', 'imran-hossain'], collaborators: [], awards: []
    },
    {
      slug: 'sylhet-hillside-villa', title: 'Sylhet Hillside Villa', category: 'Residential', lines: ['design'], status: 'Concept', year: 2026,
      location: 'Sylhet', lat: 24.8949, lng: 91.8687,
      client: 'Private', showClient: false, siteAreaKatha: 20, floors: 'G + 1', floorsCount: 2, builtUp: 6200,
      facing: 'South-east', roadWidth: 20, units: 1, basements: 0, parking: 3, rajuk: 'Not applicable',
      summary: 'A weekend house stepped into a tea-garden slope, with deep verandas for the monsoon.',
      highlights: [['Levels', '2'], ['Veranda', '1,100 sq ft'], ['Site', '20 katha']],
      team: ['nusrat-karim', 'imran-hossain'], collaborators: [], awards: []
    },
    {
      slug: 'savar-factory-soil-investigation', title: 'Savar Factory Soil Investigation', category: 'Infrastructure', lines: ['engineering'], status: 'Completed', year: 2025,
      location: 'Savar, Dhaka', lat: 23.8583, lng: 90.2667,
      client: 'Garment manufacturer', showClient: true, siteAreaKatha: 90, floors: '—', floorsCount: 0, builtUp: null,
      facing: '—', roadWidth: null, units: null, basements: null, parking: null, rajuk: 'Not applicable',
      summary: 'Twelve boreholes and a laboratory programme that set the pile design for a new five-storey factory building.',
      challenge: 'Soft fill over clay, with a high water table during the monsoon.',
      solution: 'SPT boreholes to 30 m, laboratory consolidation tests and a bored-pile recommendation.',
      impact: 'The pile design saved an estimated 12% on foundation cost compared with the first proposal.',
      highlights: [['Boreholes', '12'], ['Depth', '30 m'], ['Foundation saving', '12%']],
      team: ['mahmud-alam', 'tanvir-hasan'], collaborators: [], awards: []
    }
  ]
};
