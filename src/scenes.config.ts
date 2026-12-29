export type Scene = {
  id: string;
  title: string;
  subtitle: string;
  narration: string;
};

export const scenes: Scene[] = [
  {
    id: 'hook',
    title: 'INSIDE A CPU',
    subtitle: 'Billions of tiny switches',
    narration: 'The chip inside your phone holds billions of tiny switches. And it starts out as rock.',
  },
  {
    id: 'wafer',
    title: 'PURE SILICON',
    subtitle: 'Quartz → crystal → wafer',
    narration: 'Silicon from quartz is purified until it is almost perfectly clean, grown into one giant crystal, and sliced into thin wafers.',
  },
  {
    id: 'litho',
    title: 'PRINTING WITH LIGHT',
    subtitle: 'Photolithography',
    narration: 'Each wafer gets a light-sensitive coating. Ultraviolet light carries a circuit pattern from a mask onto the surface.',
  },
  {
    id: 'layers',
    title: 'LAYER BY LAYER',
    subtitle: 'Etch, implant, wire, repeat',
    narration: 'Plasma and chemicals carve the pattern. Atoms are added and metal wires are laid down, layer after layer, for months.',
  },
  {
    id: 'package',
    title: 'TEST AND PACKAGE',
    subtitle: 'From wafer to chip',
    narration: 'The wafer is tested and cut apart, and each good chip is sealed into a protective package.',
  },
  {
    id: 'transistor',
    title: 'THE TRANSISTOR',
    subtitle: 'On = 1, Off = 0',
    narration: 'So how does it work? Each switch is a transistor. A small voltage turns it on or off, meaning one or zero.',
  },
  {
    id: 'cycle',
    title: 'THE CPU CYCLE',
    subtitle: 'Fetch → Decode → Execute → Store',
    narration: 'Transistors form logic gates that add and compare. Guided by a clock, the CPU fetches an instruction, decodes it, executes it, and stores the result.',
  },
  {
    id: 'outro',
    title: 'BILLIONS PER SECOND',
    subtitle: 'Rock that computes',
    narration: 'It does this billions of times every second. That is how a rock learns to compute.',
  },
];
