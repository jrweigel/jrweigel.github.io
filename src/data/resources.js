// Published resources: a single source for the homepage and the resource library.
// Standalone apps use their direct public URLs (not LinkedIn redirect links).
export const resources = [
  {
    id: 'move-the-work',
    title: 'Move the Work',
    format: 'Interactive tool',
    question: 'Where does AI actually belong in my work?',
    description: 'Inventory the tasks in your role, sort them into Automate, Assist, or Human, and choose one piece of work to redesign over the next four weeks.',
    action: 'Open Move the Work',
    href: 'https://jrweigel.github.io/move-the-work/',
    article: '/blog/move-the-work',
    articleLabel: 'Read why I built it',
  },
  {
    id: 'attention-funnel',
    title: 'The Attention Funnel',
    format: '7-page PDF guide and worksheet',
    question: 'How can I spend less attention on the wrong things?',
    description: 'Define how AI filters incoming information, frames what needs you, and assists with execution — while you keep the decisions that need your judgment.',
    action: 'Download the guide (PDF)',
    href: 'https://jrweigel.github.io/downloads/attention-funnel.pdf',
    article: '/blog/attention-funnel',
    articleLabel: 'Read the original article',
  },
  {
    id: 'priority-canvas',
    title: 'Prioritization Canvas',
    format: 'Interactive tool',
    question: 'Which work should I focus on next?',
    description: 'Plot tasks against impact and effort, importance and urgency, or other lenses. Move cards as you exercise judgment. Use the optional Microsoft 365 Copilot prompt or add tasks manually.',
    action: 'Open Prioritization Canvas',
    href: 'https://jrweigel.github.io/weekly-priority-canvas/',
    note: 'Your board is stored in your browser. The optional Copilot workflow opens Microsoft 365 separately.',
  },
];
