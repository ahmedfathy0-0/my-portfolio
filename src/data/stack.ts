export interface Layer {
  id: 'silicon' | 'firmware' | 'systems' | 'web'
  side: 'hard' | 'soft'
  title: string
  text: string
  /** Ids from the projects data. */
  projects: string[]
}

/** From the bottom of the stack to the top. */
export const layers: Layer[] = [
  {
    id: 'silicon', side: 'hard', title: 'Silicon',
    text: 'I write RTL in Verilog and VHDL, verify it, and take designs from code to chip layout.',
    projects: ['cnn', 'processor', 'aes'],
  },
  {
    id: 'firmware', side: 'hard', title: 'Firmware and robotics',
    text: 'I program microcontrollers at register level and connect sensors, motors and control loops.',
    projects: ['wall-follower', 'tactic'],
  },
  {
    id: 'systems', side: 'soft', title: 'Graphics and systems',
    text: 'I build engines and tools in C++, from shaders and meshes to the interface artists use.',
    projects: ['synfig-ffd', 'grand-tide'],
  },
  {
    id: 'web', side: 'soft', title: 'Web and AI',
    text: 'I ship web platforms people use every day, and models that see and listen.',
    projects: ['ieee-cusb', 'tccd', 'spherex', 'fault-listener'],
  },
]
