import { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'residential',
    title: 'Residential Duct Cleaning',
    slug: '/residential',
    shortDesc: 'Thorough cleaning of all supply and return air ducts in your home using HEPA-filtered equipment.',
    icon: 'Home',
  },
  {
    id: 'commercial',
    title: 'Commercial Duct Cleaning',
    slug: '/commercial',
    shortDesc: 'Scheduled HVAC duct cleaning for offices, retail spaces, and multi-unit buildings.',
    icon: 'Building2',
  },
  {
    id: 'dryer-vent',
    title: 'Dryer Vent Cleaning',
    slug: '/dryer-vent',
    shortDesc: 'Remove lint build-up from dryer vents to reduce fire risk and improve dryer efficiency.',
    icon: 'Wind',
  },
  {
    id: 'furnace',
    title: 'Furnace Cleaning',
    slug: '/furnace-cleaning',
    shortDesc: 'Full furnace inspection and cleaning including burners, heat exchanger, and blower assembly.',
    icon: 'Flame',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Schedule & Assess',
    desc: 'Book online or by phone. Our technician arrives on time and does a full assessment of your HVAC system.',
  },
  {
    step: '02',
    title: 'Protect Your Home',
    desc: 'We lay drop cloths, seal registers, and use corner guards to keep your home clean throughout the job.',
  },
  {
    step: '03',
    title: 'Deep Clean',
    desc: 'Powerful negative-pressure vacuum combined with rotary brush agitation removes all debris from every duct.',
  },
  {
    step: '04',
    title: 'Inspect & Report',
    desc: 'We do a final walk-through, show you before/after results, and provide a written service report.',
  },
]
