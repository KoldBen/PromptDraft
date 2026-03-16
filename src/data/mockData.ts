export interface Section {
  type: string;
  heading: string;
  layout: string;
  elements: string[];
  cta: string;
}

export interface DesignTokens {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  borderRadius: string;
  shadow: string;
  typography: string;
  buttonStyle: string;
}

export interface AnalysisResult {
  id: string;
  url: string;
  siteTitle: string;
  pageType: string;
  detectedAudience: string;
  primaryGoal: string;
  conversionType: string;
  designStyle: string;
  complexityScore: number;
  rebuildDifficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  screenshot: string;
  sections: Section[];
  designTokens: DesignTokens;
  interactionPatterns: string[];
  generatedPrompt: string;
  improvedPrompt: string;
  implementationNotes: string;
}

export const mockAnalyses: AnalysisResult[] = [
  {
    id: '1',
    url: 'https://linear.app/',
    siteTitle: 'Linear | The purpose-built tool for modern software teams',
    pageType: 'SaaS Landing Page',
    detectedAudience: 'Product teams, engineers, designers',
    primaryGoal: 'Sign up / Lead generation',
    conversionType: 'SaaS',
    designStyle: 'Premium Dark Mode, Minimalist, High-contrast',
    complexityScore: 85,
    rebuildDifficulty: 'Hard',
    screenshot: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        type: 'Navbar',
        heading: 'Sticky Navigation',
        layout: 'Fixed top, backdrop-blur',
        elements: ['Logo', 'Features', 'Method', 'Customers', 'Pricing', 'Login', 'Sign up'],
        cta: 'Sign up'
      },
      {
        type: 'Hero',
        heading: 'Linear is a better way to build products',
        layout: 'Centered, wide text, large image preview',
        elements: ['Headline', 'Subheadline', 'Primary CTA', 'Keyboard shortcut hint', 'Main app mockup'],
        cta: 'Get started'
      },
      {
        type: 'Social Proof',
        heading: 'Powering the world\'s best teams',
        layout: 'Logo cloud, grayscale',
        elements: ['Vercel', 'Retool', 'Cash App', 'Ramp', 'Mercury'],
        cta: 'None'
      }
    ],
    designTokens: {
      primary: '#5E6AD2',
      secondary: '#FFFFFF',
      accent: '#BCC1D5',
      background: '#08090A',
      borderRadius: '8px',
      shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      typography: 'Inter, system-ui',
      buttonStyle: 'Solid, slightly rounded'
    },
    interactionPatterns: ['Sticky Nav', 'Hover States', 'Animated Mesh Gradients', 'Command Menu'],
    generatedPrompt: `Act as an Elite Frontend Architect and Design System Engineer. Your objective is to recreate the target website with absolute pixel-perfect fidelity. Every margin, padding, hex code, and animation curve must be exact.

--- 1. MASTER DESIGN TOKENS (PIXEL-PERFECT SPEC) ---

[COLORS & CONTRAST]
- BACKGROUND-PRIMARY: #000000 (Pure Black).
- BACKGROUND-SECONDARY: #08090A (Deep Obsidian).
- BORDER-DEFAULT: rgba(255, 255, 255, 0.05).
- BORDER-HOVER: rgba(255, 255, 255, 0.15).
- ACCENT-PRIMARY: #5E6AD2 (Linear Indigo).
- ACCENT-SECONDARY: #4DABF7 (Linear Cyan).
- TEXT-PRIMARY: #FFFFFF (White, 100% opacity).
- TEXT-SECONDARY: #8A8F98 (Muted Slate, 60% opacity).
- TEXT-TERTIARY: #4F545C (Dark Slate, 40% opacity).
- SELECTION-BG: rgba(94, 106, 210, 0.3).

[TYPOGRAPHY HIERARCHY]
- SYSTEM-STACK: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif.
- HEADINGS:
  * H1 (Hero): 80px / 1.1 line-height / -0.04em letter-spacing / Font-weight: 700.
  * H2 (Section): 48px / 1.2 line-height / -0.03em letter-spacing / Font-weight: 600.
  * H3 (Card): 20px / 1.4 line-height / -0.02em letter-spacing / Font-weight: 600.
- BODY:
  * Default: 16px / 1.6 line-height / -0.01em letter-spacing / Font-weight: 400.
  * Small: 13px / 1.5 line-height / 0 letter-spacing / Font-weight: 500.

[SPACING SYSTEM (EXACT PX)]
- BASE-UNIT: 4px.
- SECTION-GAP: 160px.
- COMPONENT-GAP: 24px.
- INSET-PADDING: 16px 20px.

--- 2. COMPONENT ARCHITECTURE & LAYOUT ---

[NAVBAR COMPONENT]
- Fixed at top (z-index: 1000).
- Height: 64px.
- Padding: 0 40px.
- Backdrop: 16px blur with 85% opacity obsidian background.
- Bottom Border: 1px solid white (5% opacity).
- LEFT: Logo SVG (Width 24px, Height 24px).
- CENTER: NavLinks (Home, Features, Method, Customers, Pricing).
  * Spacing: 32px between links.
  * Transition: Text color changes from Slate to White in 0.2s.
- RIGHT: Buttons (Login, Sign Up).
  * Login: Minimal ghost button.
  * Sign Up: Solid Indigo bg, 8px radius, white text.

[HERO - THE ENGINE]
- Padding-top: 120px.
- Container: 1024px centered.
- ELEMENT A: "Linear is a better way to build products"
  * Implementation: Split text into spans for staggered reveal animation.
  * Gradient: from Indigo-500 to transparent at 45deg (opacity 0.1) as a background glow.
- ELEMENT B: Subcopy (max-width 680px, centered).
- ELEMENT C: CTA Group.
  * Gap: 16px.
  * Primary Button: "Get Started" with a 2px indigo border-bottom on hover.

[THE "GLASS" FEATURE CARD]
- Border: 1px solid white (5%).
- Background: Linear gradient (180deg) from white (3%) to white (0.5%).
- Radius: 12px.
- Padding: 32px.
- Shadow: 0 8px 32px rgba(0,0,0,0.4).

--- 3. ADVANCED MOTION SPEC (FRAMER MOTION) ---

[GLOBAL PAGE ENTRANCE]
- Container: { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1 } }
- Items: StaggerChildren: 0.1s.

[SPRING CONFIGS]
- DEFAULT: { type: "spring", stiffness: 100, damping: 20, mass: 1 }
- SNAPPY: { type: "spring", stiffness: 300, damping: 30, mass: 0.8 }

[INTERACTIONS]
- Card Hover: scale: 1.02, translateY: -4px, shadow: 0 12px 48px rgba(0,0,0,0.6).
- Button Active: scale: 0.96.

--- 4. ACCESSIBILITY & SEO ---
- Semantic Tags: <nav>, <main>, <header>, <section>, <article>, <footer>.
- Contrast Ratio: Minimum 4.5:1 for all readable text.
- ARIA: Correct roles for navigation, buttons, and decorative icons.
- Images: "alt" tags provided for all visual assets.

--- 5. RESPONSIVE BREAKPOINTS ---
- MOBILE (375px+): 1 column, headline size 40px, padding horizontal 20px.
- TABLET (768px+): 2 columns for feature grid, headline 56px.
- DESKTOP (1280px+): 3 columns for cards, full 1200px container width.

--- IMPLEMENTATION NOTES ---
- Use 'clsx' and 'tailwind-merge' for all conditional classes.
- Avoid absolute units for body text, use 'rem'.
- Optimize SVGs: Remove unnecessary metadata and use currentColor for fills.
- Implementation Order: Global Styles -> Layout Components -> Domain Components -> Motion/Refinement.`,
    improvedPrompt: `Act as a conversion optimization specialist and senior developer. Improve this SaaS landing page.
    
    IMPROVEMENTS:
    - Add a "Trust Bar" immediately under the hero.
    - Increase primary CTA prominence with a glowing hover effect.
    - Add a "How it Works" section with 3 clear steps.
    - Integrate testimonials with real user avatars.`,
    implementationNotes: 'Suggested Stack: Next.js, Tailwind CSS, Framer Motion for high-end micro-interactions.'
  }
  // Add more mock analyses here...
];
