export type StationId =
  | 'experience'
  | 'projects'
  | 'research'
  | 'coursework'
  | 'about'
  | 'recs'
  | 'contact'

export type Station = {
  id: StationId
  path: string
  label: string
  hint: string
  icon: 'wrench' | 'box' | 'flask' | 'book' | 'id' | 'pin' | 'megaphone'
}

export const stations: Station[] = [
  {
    id: 'experience',
    path: '/experience',
    label: 'Tool Rack',
    hint: 'Roles & impact',
    icon: 'wrench',
  },
  {
    id: 'projects',
    path: '/projects',
    label: 'Project Crates',
    hint: 'Things I built',
    icon: 'box',
  },
  {
    id: 'research',
    path: '/research',
    label: 'Blueprint Desk',
    hint: 'AI in biomedicine',
    icon: 'flask',
  },
  {
    id: 'coursework',
    path: '/coursework',
    label: 'Course Binder',
    hint: 'HKUST coursework',
    icon: 'book',
  },
  {
    id: 'about',
    path: '/about',
    label: 'Name Badge',
    hint: 'Skills & story',
    icon: 'id',
  },
  {
    id: 'recs',
    path: '/recommendations',
    label: 'Corkboard',
    hint: 'Recommendation letters',
    icon: 'pin',
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'Call Bell',
    hint: 'Hire / reach out',
    icon: 'megaphone',
  },
]
