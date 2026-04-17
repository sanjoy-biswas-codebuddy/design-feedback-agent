

export const generateMockFeedback = () => [
  {
    id: 'fb-1',
    section: 'Navigation Bar',
    severity: 'critical',
    title: 'Logo Alignment Issue',
    description: 'The logo is misaligned by approximately 4px from the vertical center of the navigation bar. This creates visual inconsistency on larger screens.',
    suggestion: 'Apply `align-items: center` and use `flex` layout on the nav container. Ensure the logo has consistent padding on both sides.',
    marker: { x: 8, y: 3, color: 'red' },
  },
  {
    id: 'fb-2',
    section: 'Hero Section',
    severity: 'warning',
    title: 'Low Contrast CTA Button',
    description: 'The primary CTA button "Get Started" has a contrast ratio of 3.2:1 against the background gradient. WCAG AA requires at least 4.5:1 for normal text.',
    suggestion: 'Increase button background opacity or use a solid color (#4F46E5) to achieve AA compliance. Consider adding a subtle shadow for depth.',
    marker: { x: 50, y: 35, color: 'red' },
  },
  {
    id: 'fb-3',
    section: 'Hero Section',
    severity: 'info',
    title: 'Heading Typography Scale',
    description: 'The main heading uses 48px font size which works well on desktop, but consider using a fluid typography scale for better responsive behavior.',
    suggestion: 'Use `clamp(2rem, 5vw, 3.5rem)` for the heading font-size to ensure smooth scaling across breakpoints.',
    marker: { x: 45, y: 22, color: 'yellow' },
  },
  {
    id: 'fb-4',
    section: 'Feature Cards',
    severity: 'warning',
    title: 'Inconsistent Card Spacing',
    description: 'Feature cards have inconsistent internal padding: Card 1 uses 24px, Card 2 uses 20px, and Card 3 uses 28px. This breaks visual rhythm.',
    suggestion: 'Standardize padding to 24px (1.5rem) across all cards. Use a shared component or utility class for consistency.',
    marker: { x: 30, y: 60, color: 'yellow' },
  },
  {
    id: 'fb-5',
    section: 'Footer',
    severity: 'info',
    title: 'Social Links Accessibility',
    description: 'Social media icons in the footer lack aria-labels and have no visible focus indicators, making them inaccessible to screen reader users.',
    suggestion: 'Add descriptive aria-labels (e.g., aria-label="Visit our Twitter") and implement visible focus styles (:focus-visible) with a 2px outline.',
    marker: { x: 70, y: 92, color: 'blue' },
  },
  {
    id: 'fb-6',
    section: 'Typography',
    severity: 'success',
    title: 'Font Hierarchy is Strong',
    description: 'The typographic hierarchy is well-established with clear distinction between headings (H1-H3), body text, and captions. Good use of weight and size variation.',
    suggestion: 'Consider adding letter-spacing: -0.02em to headings for a more refined, modern look.',
    marker: { x: 50, y: 50, color: 'green' },
  },
];

export const generateGrammarAudit = () => [
  {
    id: 'gr-1',
    type: 'grammar',
    original: 'Get started with our product and enjoy the best experience.',
    issue: 'Weak CTA copy - lacks urgency and specificity',
    suggestion: 'Start your free trial today — experience design review like never before.',
    location: 'Hero Section - CTA Text',
    severity: 'warning',
  },
  {
    id: 'gr-2',
    type: 'spelling',
    original: 'Profesional design review',
    issue: '"Profesional" is misspelled',
    suggestion: 'Professional design review',
    location: 'Feature Card #2 - Title',
    severity: 'critical',
  },
  {
    id: 'gr-3',
    type: 'tone',
    original: 'We are the best in the market',
    issue: 'Overly generic claim without substantiation',
    suggestion: 'Trusted by 10,000+ designers worldwide for faster, smarter reviews.',
    location: 'About Section - Tagline',
    severity: 'info',
  },
  {
    id: 'gr-4',
    type: 'grammar',
    original: 'Their is many features available',
    issue: '"Their" should be "There", "many" should be preceded by "are"',
    suggestion: 'There are many features available',
    location: 'Features Section - Subtitle',
    severity: 'critical',
  },
  {
    id: 'gr-5',
    type: 'tone',
    original: 'Click here to learn more',
    issue: 'Generic link text — poor for accessibility and SEO',
    suggestion: 'Explore our design review features',
    location: 'CTA Section - Link Text',
    severity: 'warning',
  },
];

export const mockSessions = [
  {
    id: '1',
    name: 'E-commerce Redesign',
    date: '2026-03-25',
    status: 'completed',
    settings: { primaryColor: '#6366f1', secondaryColor: '#818cf8', buttonColor: '#4f46e5', iconColor: '#64748b', fontFamily: 'Outfit', spellCheck: true, alignmentCheck: false },
    files: [
      {
        id: 'f-1',
        url: '/demo-design.png',
        name: 'Homepage.png',
        feedback: generateMockFeedback(),
        grammarAudit: generateGrammarAudit(),
      }
    ],
    chatMessages: [
      { id: 'msg-1', sender: 'ai', type: 'text', text: 'Welcome! Please configure your style guide to start.' },
      { id: 'msg-2', sender: 'user', type: 'setup-submit', text: 'Style guide configured.' },
      { id: 'msg-3', sender: 'ai', type: 'text', text: 'Great! You can now upload screenshots or Figma links for review.' },
      { id: 'msg-4', sender: 'user', type: 'file-upload', text: 'Uploaded Homepage.png', fileId: 'f-1' },
      { id: 'msg-5', sender: 'ai', type: 'analysis-complete', text: 'Found 6 design issues and 5 copywriting suggestions.', fileId: 'f-1' },
    ],
    feedbackCount: 11,
  }
];
