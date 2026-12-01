import type { Field } from '../lib/projects'

export interface Project {
  id: string
  title: string
  year?: string
  fields: Field[]
  stack: string[]
  summary: string
  points: string[]
  image?: string
  live?: string
  /** Text for the live link, when it is not a site. */
  liveLabel?: string
  source?: string
}

const images = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../assets/projects/*.{webp,png,jpg,jpeg}', { eager: true, import: 'default' }))
    .map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ''), url]),
)

function image(name: string): string {
  const url = images[name]
  if (!url) throw new Error(`Missing project image: ${name}`)
  return url
}

export const FIELDS: Record<Field, string> = {
  hardware: 'Hardware',
  web: 'Web',
  ai: 'AI',
  systems: 'Graphics and systems',
}

export const projects: Project[] = [
  {
    id: 'ieee-cusb', title: 'IEEE Cairo University platform', year: '2025', fields: ['web'],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'NestJS', 'PostgreSQL'], image: image('ieee'),
    summary: 'The IEEE student branch website and admin platform, which I work on as webmaster.',
    points: [
      'Manages events, workshops, recruitment and team hierarchies from an admin dashboard.',
      'Shorter page load times through caching and image compression.',
      'Serves the whole branch and its technical chapters: RAS, CS, EMBS and PES.',
    ],
    live: 'https://ieeecusb.org', source: 'https://github.com/IEEE-CUSB/IEEE_CUSB_Frontend',
  },
  {
    id: 'tccd', title: 'TCCD website and management system', year: '2026', fields: ['web'],
    stack: ['React', 'TypeScript'], image: image('tccd'),
    summary: 'The platform for a Cairo University career center, supporting over 20,000 active users.',
    points: [
      'Event and judging system with slots, waitlists and role-based access.',
      'Admin dashboard with analytics for events, users and company profiles.',
    ],
    live: 'https://tccd.eng.cu.edu.eg/',
  },
  {
    id: 'synfig-ffd', title: 'Free-form deformation for Synfig', year: '2026', fields: ['systems'],
    stack: ['C++', 'GTKmm', 'Computer graphics'], image: image('synfig-ffd'),
    summary: 'My Google Summer of Code project: a mesh tool that bends artwork so artists can animate it without redrawing.',
    points: [
      'Interactive editing in Synfig Studio, with the mesh rendering pipeline in the core engine.',
      'PCA-based oriented bounds align the grid to rotated artwork.',
      'Alpha masking with circular dilation and Moore-neighborhood contour tracing places points around transparent images.',
      'Incremental Bowyer-Watson Delaunay triangulation with a centroid-in-polygon filter for concave shapes.',
      'Smooth grid deformation with separable bicubic Catmull-Rom interpolation.',
    ],
    live: 'https://forums.synfig.org/t/free-form-deformation-ffd-gsoc-project-documentation/17226', liveLabel: 'Documentation',
    source: 'https://github.com/synfig/synfig/pull/3724',
  },
  {
    id: 'spherex', title: 'SPHEREx motion explorer', year: '2026', fields: ['web', 'systems'],
    stack: ['Next.js', 'TypeScript', 'WebGL'], image: image('spherex'),
    summary: 'A sky viewer for spotting moving objects in NASA SPHEREx images, made by my team at NASA Space Apps 2026.',
    points: [
      'Plays images of one patch of sky over time, with difference, previous-visit and trail views.',
      'Infrared band filter, coordinate search, adjustable field of view and Gaia star data.',
      'Built by The Motion Mappers in Giza for the Planet X and SPHEREx challenge, including the data pipeline and image processing.',
    ],
    live: 'https://spherexcu.vercel.app/',
  },
  {
    id: 'grand-tide', title: 'Grand Tide', year: '2026', fields: ['systems'],
    stack: ['C++', 'OpenGL', 'GLSL'], image: image('grand-tide'),
    summary: 'A 3D raft survival RPG running on a game engine written from scratch.',
    points: [
      'Forward renderer with transparent object sorting, Phong shading and post-processing.',
      'Water shader with Fresnel reflections, refraction mapping and summed sine waves.',
      'Lightweight entity-component system with collision detection, ray-cast combat and procedural entities.',
    ],
    source: 'https://github.com/ahmedfathy0-0/Grand-Tide',
  },
  {
    id: 'cnn', title: 'CNN convolution accelerator', year: '2025', fields: ['hardware', 'ai'],
    stack: ['Verilog', 'OpenLane2', 'ASIC'],
    summary: 'A pipelined systolic array for 2D convolution, taken from RTL to GDSII.',
    points: [
      'Systolic-array dataflow designed for high MAC throughput.',
      'DMA-driven loading with dual-port SRAM buffering for kernels up to 16×16.',
      'RTL-to-GDSII flow in OpenLane2 with timing closure.',
    ],
    source: 'https://github.com/AhmedSobhy01/convolution-accelerator',
  },
  {
    id: 'wall-follower', title: 'Wall-following robot', year: '2026', fields: ['hardware', 'systems'],
    stack: ['C', 'STM32'],
    summary: 'An autonomous robot with register-level firmware and a five-state controller.',
    points: [
      'Five-state FSM for navigation, turning and data flow.',
      'STM32 programmed at register level to make better use of hardware timers.',
      'Proportional control with ultrasonic and gyro sensors, and a Wi-Fi module for tracking.',
    ],
    source: 'https://github.com/ahmedfathy0-0/WallFollowerRobot',
  },
  {
    id: 'processor', title: 'Five-stage pipelined processor', year: '2025', fields: ['hardware'],
    stack: ['VHDL', 'QuestaSim'],
    summary: 'A 32-bit RISC processor with an instruction set of more than 25 instructions.',
    points: ['Hazard detection and data forwarding.', 'Verified through simulation and testbenches in QuestaSim.'],
    source: 'https://github.com/Exo1i/5-Stage-Pipelined-Processor',
  },
  {
    id: 'etqaan', title: 'Etqaan', year: '2026', fields: ['web'],
    stack: ['Next.js', 'TypeScript', 'NestJS', 'Prisma'], image: image('etqaan'),
    summary: 'An academy platform with separate areas for students, instructors and admins.',
    points: ['Dashboards for each role.', 'Packaged for the web, Android and desktop.'],
    live: 'https://etqaan-frontend-deploy.vercel.app', source: 'https://github.com/ahmedfathy0-0/etqaan-frontend-deploy',
  },
  {
    id: 'hankers', title: 'Hankers', year: '2025', fields: ['web'],
    stack: ['React', 'TypeScript', 'Docker'], image: image('hankers'),
    summary: 'A social platform built by a team using microservices principles.',
    points: ['Responsive interface with asynchronous API integration.', 'CI/CD pipelines and containerized services.'],
    source: 'https://github.com/SWEProject25',
  },
  {
    id: 'fault-listener', title: 'Machine fault listener', year: '2026', fields: ['ai'],
    stack: ['Python', 'PyTorch'],
    summary: 'Classifies recordings of industrial machines into six operating states.',
    points: ['End-to-end audio classification pipeline.', 'Model optimized for accuracy and fast inference.'],
  },
  {
    id: 'aes', title: 'AES engine', year: '2023', fields: ['hardware'],
    stack: ['Verilog', 'FPGA'], image: image('aes'),
    summary: 'An encryption and decryption core supporting 128, 192 and 256-bit keys.',
    points: ['Modules for SubBytes, ShiftRows, MixColumns and AddRoundKey.', 'Verified against NIST test vectors.'],
    source: 'https://github.com/ahmedfathy0-0/AES',
  },
  {
    id: 'tactic', title: 'Tactic', year: '2024', fields: ['hardware', 'ai'],
    stack: ['ESP32', 'YOLOv5', 'OpenCV'],
    summary: 'Browser-controlled robots with computer vision.',
    points: ['ESP32 firmware for motor control over WebSockets.', 'YOLOv5 and OpenCV on a host server for automated decisions.'],
    source: 'https://github.com/roboSobia',
  },
  {
    id: 'company-manager', title: 'Al Nada company manager', year: '2024', fields: ['web'],
    stack: ['React', 'Express', 'PostgreSQL', 'Electron'], image: image('company-manager'),
    summary: 'A desktop ERP for customers, suppliers, inventory and sales.',
    points: ['Runs from a local server and works offline.', 'PostgreSQL data model through Prisma.'],
    source: 'https://github.com/Al-Nada-Company-Manager-App',
  },
  {
    id: 'alnada-web', title: 'Al Nada website', fields: ['web'],
    stack: ['Next.js'], image: image('alnada-web'),
    summary: 'The company website, with its products, services and partners.',
    points: ['Catalog of products and services.'],
    live: 'http://alnadascientific.com/',
  },
  {
    id: 'nexamart', title: 'NexaMart', year: '2025', fields: ['web'],
    stack: ['Next.js', 'Redux Toolkit', 'Laravel', 'MySQL'], image: image('nexamart'),
    summary: 'An online store with cart, order processing and an admin dashboard.',
    points: ['Sanctum authentication.', 'Order processing and admin analytics.'],
    source: 'https://github.com/ahmedfathy0-0/NexaMart',
  },
  {
    id: 'starcode', title: 'Interactive orrery', year: '2024', fields: ['web', 'systems'],
    stack: ['React', 'Three.js'], image: image('starcode'),
    summary: 'Orbits and near-Earth objects in the browser, made at NASA Space Apps Challenge 2024.',
    points: ['Simulates orbital mechanics and near-Earth object paths.'],
    live: 'https://pharoh-s-star-code.vercel.app/', source: 'https://github.com/ahmedfathy0-0/Pharoh-s-StarCode',
  },
  {
    id: 'image-restoration', title: 'Historical photo restoration', year: '2024', fields: ['ai'],
    stack: ['Python', 'Deep learning'], image: image('restoration'),
    summary: 'Repairs and restores damaged historical photographs.',
    points: ['Pipeline for denoising, deblurring and inpainting.', 'Telea inpainting combined with deep learning models.'],
    source: 'https://github.com/ahmedfathy0-0/Image-Colorization-of-Historical-Photos',
  },
  {
    id: 'path-planning', title: 'Path planning analysis', year: '2024', fields: ['ai'],
    stack: ['Python'],
    summary: 'Benchmarks A*, Dijkstra and RRT on complexity and execution time.',
    points: ['Compares pathfinding algorithms on computational cost and run time.'],
    source: 'https://github.com/ahmedfathy0-0/Path-Planing-Analysis',
  },
  {
    id: 'tayseer', title: 'Tayseer', year: '2024', fields: ['web'],
    stack: ['Next.js', 'TypeScript'], image: image('tayseer'),
    summary: 'A corporate website with server-side rendering.',
    points: ['Server-rendered pages with strict typing.'],
    live: 'https://tayseer-web.vercel.app/', source: 'https://github.com/ahmedfathy0-0/Tayseer-web',
  },
  {
    id: 'brick-breakers', title: 'x86 Brick Breakers', year: '2024', fields: ['systems'],
    stack: ['x86 assembly', 'MASM'], image: image('brick'),
    summary: 'A real-time multiplayer arcade game in assembly.',
    points: ['Writes directly to video memory.', 'Handles hardware interrupts for real-time input.'],
    source: 'https://github.com/ahmedfathy0-0/Brick-Breakers-Game-Assembly-8086',
  },
  {
    id: 'blog', title: 'Blog platform', year: '2024', fields: ['web'],
    stack: ['Node.js', 'Express', 'PostgreSQL'], image: image('blog'),
    summary: 'A content platform with rich-text editing and image uploads.',
    points: ['Create, edit and delete posts with Quill.', 'Image handling with Multer.'],
    live: 'https://blog-web-application-puce.vercel.app', source: 'https://github.com/ahmedfathy0-0/Blog-web-application',
  },
  {
    id: 'guardians', title: 'Guardians of the Galaxy', year: '2023', fields: ['systems'],
    stack: ['C++'], image: image('guardians'),
    summary: 'A combat simulation built on custom data structures.',
    points: ['Models fleet behavior between opposing armies.'],
    source: 'https://github.com/ahmedfathy0-0/DS-Guardians-of-the-Galaxy',
  },
  {
    id: 'paint', title: 'Paint for Kids', year: '2023', fields: ['systems'],
    stack: ['C++', 'OOP'], image: image('paint'),
    summary: 'A desktop drawing app with shape tools, fills and game modes.',
    points: ['Polymorphic shape classes.', 'Stack-based undo and redo.'],
    source: 'https://github.com/ahmedfathy0-0/PT-Project',
  },
]
