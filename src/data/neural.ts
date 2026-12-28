export type LayerId = 'input' | 'hidden' | 'output';

export interface NeuralNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: LayerId;
  note: string;
  tag: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface NeuralEdge {
  from: string;
  to: string;
  weight: number; // 0.35 to 1.0
}

export const neuralNodes: NeuralNode[] = [
  // Input layer — core drives
  {
    id: 'curiosity',
    label: 'Try Everything',
    sublabel: 'novelty bias',
    layer: 'input',
    tag: 'input_01',
    note: 'If a skill looks slightly intimidating or weirdly niche, I want to learn the first 80% quickly just to understand how its mechanics really work.',
  },
  {
    id: 'patterns',
    label: 'Pattern Hunger',
    sublabel: 'structure',
    layer: 'input',
    tag: 'input_02',
    note: 'Whether it is cube algorithms, chess tactics, or mental arithmetic shortcuts, my brain loves spotting repeatable structure underneath noise.',
  },
  {
    id: 'story',
    label: 'Show & Tell',
    sublabel: 'communication',
    layer: 'input',
    tag: 'input_03',
    note: 'Making something is half the fun; explaining it clearly on camera, on stage, or in a tight visual frame is what makes it stick.',
  },
  {
    id: 'competition',
    label: 'Measure & Beat',
    sublabel: 'feedback loop',
    layer: 'input',
    tag: 'input_04',
    note: 'Timers, Elo ratings, and streaks turn practice into a clean optimization problem—tight feedback beats vague effort.',
  },

  // Hidden layer — mental representations
  {
    id: 'deconstruct',
    label: 'Deconstruct',
    sublabel: 'h₁ · ReLU',
    layer: 'hidden',
    tag: 'hidden_01',
    note: 'Break big unfamiliar crafts into small atomic drills—the same instinct that helps me slice an ML latency bottleneck from 2s down to 10ms.',
  },
  {
    id: 'deliberate',
    label: 'Deliberate Rep',
    sublabel: 'h₂ · ReLU',
    layer: 'hidden',
    tag: 'hidden_02',
    note: 'Quiet repetition until muscle memory takes over: old card sleights that still fool people, sub-30s cubing, and 200+ days of daily Matiks.',
  },
  {
    id: 'framing',
    label: 'Visual Framing',
    sublabel: 'h₃ · tanh',
    layer: 'hidden',
    tag: 'hidden_03',
    note: 'Pacing, hooks, misdirection, and attention—useful both for Astrodreamers / spareo content and for computer vision demos people understand instantly.',
  },
  {
    id: 'heuristics',
    label: 'Fast Heuristics',
    sublabel: 'h₄ · ReLU',
    layer: 'hidden',
    tag: 'hidden_04',
    note: 'Prune the search tree fast without losing accuracy. Helps across speed maths, chess games, and engineering trade-offs.',
  },

  // Output layer — real hobbies (7)
  {
    id: 'magic',
    label: 'Card Magic',
    layer: 'output',
    tag: 'hobby_01',
    note: 'During Covid I had a lot of free time. Inspired by <strong>Dynamo Magician</strong>, I started learning tricks off YouTube. Haven’t learned new magic recently—still using my <strong>old tricks, and they still work</strong>.',
  },
  {
    id: 'cubing',
    label: 'Cubing',
    layer: 'output',
    tag: 'hobby_02',
    note: 'Started in <strong>Class 8</strong> and kept going—constant exploration got me to solving the whole cube <strong>under 30 seconds</strong>. <strong>Trivia:</strong> it’s less about genius solving and more about how many <em>formulas</em> you remember.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    layer: 'output',
    tag: 'hobby_03',
    note: 'Started during Covid. Channel name: <strong>Astrodreamers</strong>—I was really into <strong>space</strong>, so I made videos on those topics. Honestly <strong>pretty funny to rewatch</strong> those videos now.',
    linkUrl: 'https://www.youtube.com/@astrodreamers6291',
    linkLabel: 'Visit @astrodreamers6291 ↗',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    layer: 'output',
    tag: 'hobby_04',
    note: 'The world is changing and content creation is booming, so I started <strong>spareo</strong>—where I try to put <strong>random stuff regularly</strong>.',
    linkUrl: 'https://www.instagram.com/spareo100/',
    linkLabel: 'Visit @spareo100 ↗',
  },
  {
    id: 'books',
    label: 'Reading Books',
    layer: 'output',
    tag: 'hobby_05',
    note: 'Huge fan of <strong>buying books</strong>—actually finishing them, still working on that (tried many times).<br/><strong>Completed:</strong> Atomic Habits · How to Win Friends &amp; Influence People · Rich Dad Poor Dad <em>(audiobook)</em>.',
  },
  {
    id: 'chess',
    label: 'Chess',
    layer: 'output',
    tag: 'hobby_06',
    note: 'Very <strong>on-and-off relationship</strong> with chess, though I genuinely love playing. Planning to finally <strong>improve my rating this year</strong>.',
  },
  {
    id: 'matiks',
    label: 'Matiks',
    layer: 'output',
    tag: 'hobby_07',
    note: 'Started solving maths here as practice and stuck with it as a habit—<strong>200+ days streak</strong> now. I love seeing <strong>how fast math can run inside my brain</strong>.',
  },
];

export const neuralEdges: NeuralEdge[] = [
  // Input -> Hidden (10)
  { from: 'curiosity', to: 'deconstruct', weight: 0.9 },
  { from: 'curiosity', to: 'framing', weight: 0.65 },
  { from: 'curiosity', to: 'deliberate', weight: 0.5 },
  { from: 'patterns', to: 'deconstruct', weight: 0.8 },
  { from: 'patterns', to: 'heuristics', weight: 0.95 },
  { from: 'patterns', to: 'deliberate', weight: 0.65 },
  { from: 'story', to: 'framing', weight: 0.95 },
  { from: 'story', to: 'deconstruct', weight: 0.55 },
  { from: 'competition', to: 'deliberate', weight: 0.85 },
  { from: 'competition', to: 'heuristics', weight: 0.9 },

  // Hidden -> Output (14)
  { from: 'deconstruct', to: 'magic', weight: 0.85 },
  { from: 'deconstruct', to: 'cubing', weight: 0.9 },
  { from: 'deconstruct', to: 'books', weight: 0.7 },

  { from: 'deliberate', to: 'magic', weight: 0.9 },
  { from: 'deliberate', to: 'cubing', weight: 0.95 },
  { from: 'deliberate', to: 'chess', weight: 0.75 },
  { from: 'deliberate', to: 'matiks', weight: 0.85 },

  { from: 'framing', to: 'magic', weight: 0.75 },
  { from: 'framing', to: 'youtube', weight: 0.95 },
  { from: 'framing', to: 'instagram', weight: 0.95 },
  { from: 'framing', to: 'books', weight: 0.6 },

  { from: 'heuristics', to: 'chess', weight: 0.95 },
  { from: 'heuristics', to: 'matiks', weight: 0.95 },
  { from: 'heuristics', to: 'cubing', weight: 0.65 },
];
