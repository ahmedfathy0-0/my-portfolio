import type { Span } from '../lib/timeline'

export type Signal = 'edu' | 'work' | 'lead'

export interface Entry extends Span {
  id: string
  signal: Signal
  org: string
  /** Short name that fits inside a timeline cell. */
  short: string
  role: string
  dates: string
  points: string[]
}

export const TIMELINE = { from: '2022-01', to: '2027-12' }

const now = new Date()
export const CURRENT_MONTH = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

export const entries: Entry[] = [
  {
    id: 'gsoc', signal: 'work', org: 'Google Summer of Code, Synfig Studio', short: 'GSoC',
    role: 'Open source C++ developer', dates: 'May to Aug 2026', start: '2026-05', end: '2026-08',
    points: [
      'Developed the 2D free-form deformation layer: artists bend images with a grid or a custom mesh instead of redrawing them.',
      'Split the work between an interactive GTKmm tool in Synfig Studio and the mesh rendering pipeline in the core engine, with full undo and redo.',
      'Built automatic fitting and triangulation: PCA-based bounds, contour tracing around transparent images and Delaunay meshes.',
      'Refined the tool with feedback from artists on the Synfig forum.',
    ],
  },
  {
    id: 'si-vision', signal: 'work', org: 'SI-Vision', short: 'SI-Vision',
    role: 'ASIC design intern', dates: '2026', start: '2026-01', end: '2026-12',
    points: ['Internship covering digital IC design flow, RTL design in Verilog and SystemVerilog, verification, synthesis and timing analysis.'],
  },
  {
    id: 'ieee', signal: 'lead', org: 'IEEE Cairo University Student Branch', short: 'IEEE CUSB',
    role: 'Webmaster', dates: 'Oct 2025 to present', start: '2025-10', end: CURRENT_MONTH,
    points: [
      'Develop the platform for events, workshops, recruitment and team hierarchies, with an admin dashboard.',
      'Reduced page load times through caching and image compression.',
      'Scaled it to serve the whole branch and its technical chapters: RAS, CS, EMBS and PES.',
    ],
  },
  {
    id: 'tccd', signal: 'lead', org: 'Technical Center for Career Development', short: 'TCCD',
    role: 'Frontend developer', dates: 'Jun 2025 to present', start: '2025-06', end: CURRENT_MONTH,
    points: ['Built event management, HR and judging systems with role-based access, attendance tracking, custom forms and analytics.'],
  },
  {
    id: 'al-nada', signal: 'work', org: 'Al Nada Scientific Office', short: 'Al Nada Scientific Office',
    role: 'Software developer, part-time', dates: 'Jun 2022 to 2025', start: '2022-06', end: '2025-12',
    points: [
      'Developed a desktop ERP for customers, suppliers, inventory and sales with React, Express, PostgreSQL and Electron.',
      'Built the company website with an online catalog of products, services and partners.',
    ],
  },
  {
    id: 'phd', signal: 'lead', org: 'Physics Helping District', short: 'Physics Helping District',
    role: 'Team leader', dates: 'Jun 2022 to 2024', start: '2022-06', end: '2024-12',
    points: ['Led a peer tutoring initiative in electronics.'],
  },
  {
    id: 'cairo', signal: 'edu', org: 'Cairo University, Faculty of Engineering', short: 'Cairo University, Computer Engineering',
    role: 'B.Sc. in Computer Engineering', dates: '2022 to 2027', start: '2022-01', end: '2027-12',
    points: ['GPA 3.6. Distinction in VLSI design and excellent in computer architecture.'],
  },
]
