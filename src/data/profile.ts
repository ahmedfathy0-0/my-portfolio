export const profile = {
  name: 'Ahmed Fathy',
  email: 'ahmedfathi20044002@gmail.com',
  location: 'Giza, Egypt',
  links: [
    { label: 'GitHub', href: 'https://github.com/ahmedfathy0-0' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmedfathy-x1' },
    { label: 'WhatsApp', href: 'https://wa.me/201552851443' },
  ],
  cvs: [
    { label: 'Software CV', href: '/Ahmed-Fathy-Software-CV.pdf' },
    { label: 'Hardware CV', href: '/Ahmed-Fathy-Hardware-CV.pdf' },
  ],
} as const

export interface Skill {
  area: string
  items: string
}

/** The two sides of the chip drawn in the skills section. */
export const skills: Record<'hardware' | 'software', Skill[]> = {
  hardware: [
    { area: 'Digital design', items: 'Verilog, VHDL, RTL design, pipelining, RTL-to-GDSII, static timing analysis, DRC/LVS' },
    { area: 'Hardware tools', items: 'QuestaSim, ModelSim, Intel Quartus Prime, OpenLane2, GTKWave' },
    { area: 'Embedded and robotics', items: 'STM32, ESP32, AVR/Arduino, sensor integration, WebSockets' },
    { area: 'Low-level languages', items: 'C, C++, x86 and MIPS assembly' },
  ],
  software: [
    { area: 'Web', items: 'TypeScript, React, Next.js, Tailwind CSS, Three.js, Node.js, Express, Laravel, PHP, GraphQL' },
    { area: 'Data', items: 'SQL, PostgreSQL, MySQL, MongoDB, Prisma' },
    { area: 'AI and vision', items: 'Python, PyTorch, TensorFlow, OpenCV, YOLO, NumPy, Pandas, scikit-learn' },
    { area: 'Graphics and systems', items: 'OpenGL, GLSL, GTKmm, Linux, multithreading, sockets, Docker, CI/CD' },
  ],
}
