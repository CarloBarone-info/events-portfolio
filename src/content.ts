export const natom = {
  title: 'NATOM',
  subtitle: 'Nordic university music festival',
  role: 'Overall coordinator',
  dates: '13–15 November 2026',
  stats: [
    { value: '~300', label: 'Participants' },
    { value: '6', label: 'Orchestras' },
    { value: '~18 months', label: 'Preparation' },
    { value: '~SEK 300k', label: 'Budget' },
  ],
  overview: 'A three-day festival bringing together six orchestras from Nordic technical universities. Over approximately 18 months, I helped keep the committee’s workstreams aligned, from early planning through the festival itself.',
  responsibilities: ['Budget planning', 'Teams & staffing', 'Food & catering', 'Accommodation', 'Performances', 'Storage', 'Transport', 'Practical handoffs'],
  contribution: 'Each area had people doing the work; my role was to connect them and help the whole event come together.',
  outcome: 'The accounts are still being finalized, but currently indicate a surplus of about SEK 50,000. That result reflects the careful work of the technical and food teams and the wider committee.',
} as const;

export const events = [
  {
    id: 'concerts',
    category: 'Concerts',
    title: 'Annual concerts across three Stockholm student orchestras',
    role: 'Concert organizer',
    dates: '2021, 2023, 2024',
    description: 'Organized an annual concert for each of three Stockholm student orchestras. Each event involved more than 150 people, with roughly 250 at the largest. All three met their budgets or finished with a surplus and received positive feedback from guests and organizers.',
    highlight: '150+ people per event',
    color: 'apricot',
  },
  {
    id: 'qork',
    category: 'Orchestra gathering',
    title: 'QORK',
    role: 'Lead organizer, then committee member',
    dates: '2024–2025',
    description: 'Led the 2024 gathering of Stockholm’s three student orchestras and returned as a committee member with substantial responsibilities in 2025. A last-minute venue change in 2024 disrupted the plan and budget — a practical lesson in contingency planning.',
    highlight: 'Contingency planning',
    color: 'lavender',
  },
  {
    id: 'tour',
    category: 'Tour',
    title: 'Tjörnfisk och Hårgalåten',
    role: 'Tour organizer · Kårsdraget',
    dates: '2024',
    description: 'Organized an orchestra tour to Tjörn and Hårgaberget for Kårsdraget, including transport, accommodation and performances.',
    highlight: 'Travel & logistics',
    color: 'sage',
  },
  {
    id: 'stork',
    category: 'National festival',
    title: 'STORK',
    role: 'Communications & operations support',
    dates: '2024',
    description: 'Supported the organizing committee with communications and practical tasks that kept the festival running. The event brought together Swedish student orchestras and international guests.',
    highlight: 'Committee support',
    color: 'yellow',
  },
] as const;

export const leadership = [
  { role: 'Dance-group lead', organization: 'Paletten / PromenadorQuestern', dates: '2025–2026' },
  { role: 'Conductor and repertoire lead', organization: 'Blåslaget', dates: '2025' },
  { role: 'Music and repertoire planning', organization: 'Kårsdraget', dates: '2024' },
  { role: 'Vice chair', organization: 'Blåslaget', dates: '2024' },
  { role: 'Orchestra lead', organization: 'PromenadorQuestern', dates: '2021–2022' },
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
