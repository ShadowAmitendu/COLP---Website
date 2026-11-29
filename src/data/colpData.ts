import { assetUrl } from '../utils/assetUrl';

export interface NavItem {
  label: string;
  footerLabel?: string;
  to: string;
}

export interface ResourceLink {
  id: string;
  title: string;
  category: 'Operations' | 'Protocols' | 'Field guide' | 'Media';
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  showOnHome: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  division: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Documents', to: '/documents' },
  {
    label: 'Sub-department forms',
    footerLabel: 'Sub-departments and forms',
    to: '/forms',
  },
];

export const RESOURCES: ResourceLink[] = [
  {
    id: 'roster',
    title: 'Our schedule and roster',
    category: 'Operations',
    description:
      'Active personnel assignments, callsigns, shift rotations, and current department roster status.',
    ctaLabel: 'Go to roster',
    href: 'https://docs.google.com/spreadsheets/d/18dsZQyVOZ7dFrK5UCpyt23C_cuDacS4a9MLhGKXyW-I',
    image: assetUrl('images/img1.png'),
    imageAlt: 'COLP emergency cruiser overlooking city lights at dusk',
    showOnHome: true,
  },
  {
    id: 'sop',
    title: 'Standard operating procedures',
    category: 'Protocols',
    description:
      'COLP dispatch guidelines, scene protocols, radio etiquette, and emergency response rules.',
    ctaLabel: 'Go to SOP',
    href: 'https://docs.google.com/document/d/1cWLQr6VvE1IqQNMEjMyrW6YtjCIlQKhS-2JtCDeJ_GA',
    image: assetUrl('images/img2.png'),
    imageAlt: 'Front view of emergency response cruiser with lightbars active',
    showOnHome: true,
  },
  {
    id: 'cheat-sheet',
    title: 'Field cheat sheet',
    category: 'Field guide',
    description:
      'Reference notes for medical treatments, triage steps, radio codes, and scene checklists.',
    ctaLabel: 'Go to cheat sheet',
    href: 'https://docs.google.com/document/d/1I14MAqPp9yPtjFUGKhfApNPEKjGslSyQr5BAlM1G5X8/edit?usp=sharing',
    image: assetUrl('images/img3.png'),
    imageAlt: 'Emergency vehicle parked overlooking the illuminated city skyline',
    showOnHome: true,
  },
  {
    id: 'youtube',
    title: 'ETHX PLAYZ on YouTube',
    category: 'Media',
    description:
      'Patrol clips, emergency response dispatches, and community moments from Liberty City.',
    ctaLabel: 'Go to YouTube',
    href: 'https://www.youtube.com/@Jim_Street',
    image: assetUrl('images/hero_img.png'),
    imageAlt: 'Hospital emergency entrance at night in Liberty City',
    showOnHome: false,
  },
];

export const LEADERSHIP: TeamMember[] = [
  {
    name: 'Tango Charlie',
    role: 'Director of COLP',
    division: 'Command and operations',
    bio: 'Join Director Tango Charlie and the COLP medical team in Liberty City. Our paramedics respond with modern equipment when every second counts.',
    image: assetUrl('images/team_tango.png'),
    imageAlt: 'Director Tango Charlie in COLP EMS uniform with stethoscope and radio mic',
  },
];

export const ABOUT_STORY = {
  eyebrow: 'City of Liberty Paramedicine',
  title: 'The virtual heroes',
  subtitle: 'A night with COLP',
  paragraphs: [
    'As the sun set over Los Santos, the members of City of Liberty Paramedicine knew their shift was far from over. They had answered emergencies throughout the day, and night calls were starting.',
    'They checked their gear and prepared for the next dispatch. Every call gave them a chance to help someone in need.',
    'Their pagers went off, and the crew responded to a shooting with gunfire still audible nearby.',
    'Working together, the paramedics treated the wounded on scene and transported them to the hospital for care.',
    'On the return trip to base, dispatch sent another call. A car had crashed into a building with multiple injuries.',
    'The crew drove directly to the crash site, provided emergency medical treatment, and evacuated the injured to safety.',
    'By sunrise over Los Santos, the members of City of Liberty Paramedicine had spent the night pulling patients out of danger and keeping the server community running.',
    'Joining City of Liberty Paramedicine in GTA 5 RP meant joining a dedicated group of players focused on medical response when every second counted.',
  ],
};

export const DEPARTMENT_DETAILS = [
  { label: 'Organization', value: 'City of Liberty Paramedicine' },
  { label: 'Jurisdiction', value: 'Liberty City and Los Santos' },
  { label: 'Setting', value: 'GTA 5 RP Emergency Services' },
  { label: 'Director', value: 'Tango Charlie' },
];
