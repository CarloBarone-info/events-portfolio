export const natom = {
  title: 'NATOM',
  subtitle: 'Nordiska AmatörTeknologOrkestrarnas Mission',
  role: 'Overall event coordinator · NATOModör',
  dates: '13–15 November 2026',
  stats: [
    { value: '~300', label: 'Participants' },
    { value: '6', label: 'Nordic orchestras' },
    { value: '~1 year', label: 'Volunteer planning' },
    { value: '~SEK 300k', label: 'Event budget' },
  ],
  overview: 'A three-day international gathering of six student orchestras with roots in Nordic technical universities. As overall coordinator, I led a six-person organizing committee and held overarching responsibility for planning, budgeting and delivery from the first planning meeting to the festival weekend.',
  responsibilities: ['Budget ownership', 'Venue & supplier sourcing', 'Sponsorship outreach', 'Cross-team coordination', 'Food & drink', 'Accommodation', 'Stage & performances', 'Transport & logistics', 'Theme & social events'],
  contribution: 'I prepared and consolidated the budget, developed the financial calculations and sourced the event requirements, working with each committee lead on their specialist workstream. Relevant leads handled payments and their operational delivery; accommodation coordination was largely delegated. I also approached potential sponsors, although the standalone nature of the event limited sponsorship uptake.',
  outcome: 'The event finished with a reported budget surplus of approximately SEK 50,000. The surplus was redistributed to cover participation costs for active members of the hosting association, making their attendance free of charge. This was a collective committee achievement.',
  committee: [
    { title: 'NATOModör', responsibility: 'Overall coordination, oversight and budgeting' },
    { title: 'TransportOdör', responsibility: 'Transport and logistics' },
    { title: 'BoendeOdör', responsibility: 'Accommodation' },
    { title: 'KonsertOdör', responsibility: 'Concerts and performances' },
    { title: 'FestOdör', responsibility: 'Parties and social events' },
    { title: 'Ekonom/TechOdör', responsibility: 'Technical equipment and finance' },
  ],
  orchestras: [
    { name: 'The Alliance Orchestra and Chalmersbaletten', city: 'Gothenburg, Sweden' },
    { name: 'Humpsvakar and Rumpskakar', city: 'Helsinki, Finland' },
    { name: 'Retuperän WBK', city: 'Helsinki, Finland' },
    { name: 'Axelbandet', city: 'Turku, Finland' },
    { name: 'Strindens Promenade Orchester', city: 'Trondheim, Norway' },
    { name: 'PromenadorQuestern och med Baletten Paletten', city: 'Stockholm, Sweden' },
  ],
} as const;

export const events = [
  {
    id: 'concerts',
    category: 'Concerts',
    title: 'Annual concerts across three Stockholm student orchestras',
    role: 'Concert director · Konsertgeneral',
    dates: '2023–2024',
    description: 'Directed one annual concert for each of Stockholm’s three student orchestras. Sourced venues, recruited volunteer catering and bar teams, organized working groups and coordinated food and technical equipment suppliers for concerts and their subsequent parties.',
    highlight: 'Up to ~250 attendees at a single concert',
    color: 'apricot',
    details: [
      '2023 · Obalanserat — PromenadorQuestern och med Baletten Paletten (KTH), approximately 250 attendees.',
      '2023 · Klockslaget anniversary concert — Blåslaget & Dragplåstret (Karolinska Institutet), approximately 120–150 attendees.',
      '2024 · Annual concert — Kårsdraget & Kårsetten (Stockholm University), approximately 120–150 attendees.',
    ],
  },
  {
    id: 'qork',
    category: 'Orchestra gathering',
    title: 'QORK',
    role: 'Lead organizer, then committee member',
    dates: '2024–2025',
    description: 'Led the 2024 gathering of Stockholm’s three student orchestras and returned as a committee member with substantial responsibilities in 2025. A last-minute venue change in 2024 disrupted the plan and budget — a practical lesson in contingency planning.',
    highlight: 'Cross-organization coordination & contingency planning',
    color: 'lavender',
    details: [],
  },
  {
    id: 'tour',
    category: 'Tour',
    title: 'Tjörnfisk och Hårgalåten',
    role: 'Co-tour organizer · Turnégeneral · Kårsdraget',
    dates: '2025',
    description: 'Co-organized a tour for Kårsdraget to the island of Tjörn and Hårga in Hälsingland, inspired by two pieces in the orchestra’s repertoire. Coordinated travel, accommodation and performances as part of the organizing team.',
    highlight: 'Multi-destination travel & logistics',
    color: 'sage',
    details: [],
  },
  {
    id: 'stork',
    category: 'National festival',
    title: 'STORK',
    role: 'Orchestra logistics lead · Balkesteransvarig',
    dates: '2024',
    description: 'Served on the organizing committee of Sweden’s national student orchestra festival, with responsibility for orchestra logistics. Coordinated across the festival organization and participating groups.',
    highlight: 'National festival operations',
    color: 'yellow',
    details: [],
  },
] as const;

export const leadership = [
  { role: 'Regional chair & national board representative', organization: 'SMASK · Stockholm', dates: '2023–2024' },
  { role: 'Vice chair', organization: 'Blåslaget', dates: '2024' },
  { role: 'Association auditor', organization: 'PromenadorQuestern', dates: '2023–2025' },
  { role: 'Orchestra logistics lead & conductor', organization: 'PromenadorQuestern', dates: '2021–2022' },
  { role: 'Party coordinator', organization: 'Blåslaget', dates: '2026' },
  { role: 'Dance-group lead', organization: 'Paletten / PromenadorQuestern', dates: '2025–2026' },
  { role: 'Conductor & equipment coordinator', organization: 'Blåslaget', dates: '2025' },
  { role: 'Artistic director', organization: 'Kårsdraget', dates: '2024' },
] as const;

export const roleHistory = [
  {
    organization: 'PromenadorQuestern och med Baletten Paletten',
    affiliation: 'KTH Royal Institute of Technology · August 2019 – November 2026',
    roles: [
      { dates: '2020–2021', role: 'Website manager (Webbis)' },
      { dates: '2021–2022', role: 'Orchestra logistics lead (OrQuesterchef) and conductor (Qonducteur)' },
      { dates: '2022–2023', role: 'Annual concert director (Quonsärtgeneral), Obalanserat; election committee member (Valberedning)' },
      { dates: '2023–2024', role: 'Artistic director (Quonstnärlig Skedare) and auditor (Revisor)' },
      { dates: '2024–2025', role: 'Equipment coordinator (Materialförvanskare) and auditor (Revisor); Baquis (best baker)' },
      { dates: '2025–2026', role: 'Dance-group lead (Balettchef), NATOM overall coordinator (NATOModör); Baquis (best baker)' },
    ],
  },
  {
    organization: 'Blåslaget & Dragplåstret',
    affiliation: 'Karolinska Institutet · January 2023 – present',
    roles: [
      { dates: '2023', role: 'Anniversary concert director (Konsertgeneral), Klockslaget' },
      { dates: '2024', role: 'Vice chair (Vice Ordförande)' },
      { dates: '2025', role: 'Conductor / artistic director (Maestro) and equipment coordinator (Materialansvarig)' },
      { dates: '2026', role: 'Party coordinator (Klubbis)' },
    ],
  },
  {
    organization: 'Kårsdraget & Kårsetten',
    affiliation: 'Stockholm University · January 2023 – present',
    roles: [
      { dates: '2024', role: 'Artistic director (Musicus) and annual concert director (Konsertgeneral)' },
      { dates: '2025', role: 'Co-tour organizer (Turnégeneral), Tjörnfisk och Hårgalåten' },
      { dates: 'Jan–Jun 2026', role: 'Dance-group lead (Balettchef), Kårsetten' },
      { dates: 'Mar 2026', role: 'Conductor (Dirigent)' },
    ],
  },
  {
    organization: 'SMASK & national student orchestra network',
    affiliation: 'Regional and national coordination',
    roles: [
      { dates: '2023–2024', role: 'Chair of Stockholm SMASK and Stockholm representative on the national Riks-SMASK board' },
      { dates: '2024', role: 'Orchestra logistics lead (Balkesteransvarig) in the STORK festival committee' },
      { dates: '2024–2025', role: 'Kårsdraget representative on the Stockholm SMASK board' },
      { dates: '2026', role: 'Årets SMASKigaste Person — recognition for contributions to SMASK' },
    ],
  },
] as const;

export const bookingPartners = [
  'Tekniska Högskolans Studentkår',
  'Akademiska Hus',
  'Medicinska Föreningen',
  'Stockholms Universitets Studentkår',
  'Spånga Folkets Hus',
] as const;

export const contact = {
  email: 'carlo.barone.info@gmail.com',
  linkedin: 'https://www.linkedin.com/in/carlobarone1897',
  technicalPortfolio: 'https://info.carlobarone.com/',
} as const;

export const cvs = [
  { language: 'English', filename: 'Carlo_Barone_Events_CV_EN.pdf' },
  { language: 'Svenska', filename: 'Carlo_Barone_Events_CV_SV.pdf' },
] as const;
