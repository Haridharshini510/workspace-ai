/**
 * Single source of truth for every user-visible string on the landing page.
 *
 * How this file is organised
 * --------------------------
 *  1. SHORT LABELS - nav items, buttons, eyebrows, section headings, card
 *     titles, plan names, tags, FAQ questions. These are the strings that make
 *     the layout recognisable as this design.
 *  2. LONG COPY (`longCopy`) - every body paragraph, quote, feature line and
 *     FAQ answer, grouped in one object so the whole lot can be swapped in one
 *     pass. Each entry fills the same slot as the reference: same length, same
 *     line count.
 *  3. DATA - numbers, names, prices, roles, logo wordmarks. Same shape, edit in
 *     place.
 *
 * A "\n" inside a string is a hard line break, exactly where the design breaks
 * that line. Remove or move it if your words wrap differently.
 *
 * Replace the words here; no component needs to be touched.
 */

/* ------------------------------------------------------------------ */
/* 1. SHORT LABELS                                                     */
/* ------------------------------------------------------------------ */

export const brand = {
  name: 'Verseo',
  email: 'verseo@gmail.com',
  newsletterPlaceholder: 'jane@framer.com',
}

export const nav = {
  links: ['Product', 'Use Cases', 'Examples', 'Pricing', 'Contact Us'],
  cta: 'Get Template Free',
}

export const hero = {
  eyebrow: 'AI writing tool',
  title: ['Write better content.', 'Faster. With AI'],
  primary: 'Get Started',
  secondary: 'Try Demo',
  promptPlaceholder: 'What do you want to write today?',
  chips: ['AI Writer', 'Brand Voice', 'Rewrite', 'Summarize'],
}

export const logoStrip = {
  caption: 'Trusted by modern teams',
  logos: ['DriveON', 'Courto', 'Vista', 'Rentigo', 'Carvia'],
}

export const difference = {
  eyebrow: 'the difference',
  title: ['Where content friction', 'ends, clarity begins'],
  columns: [
    {
      title: 'Fragmented writing',
      tone: 'bad' as const,
      items: [
        'Ideas don’t translate into clear content',
        'Constantly starting from a blank page',
        'No clear structure or direction',
      ],
    },
    {
      title: 'Manual workflows',
      tone: 'bad' as const,
      items: [
        'Writing takes too much time',
        'Endless editing and rewriting',
        'Inconsistent tone across channels',
      ],
    },
    {
      title: 'AI-powered content flow',
      tone: 'good' as const,
      items: [
        'Generate structured content in seconds',
        'Keep your voice consistent everywhere',
        'Refine, edit, and scale effortlessly',
      ],
    },
  ],
}

export const features = {
  eyebrow: 'features',
  title: ['Everything you need', 'to create better content'],
  cards: [
    { title: 'Smart Rewrite', tone: 'ink' as const, shape: 'blob' as const },
    { title: 'AI Writing', tone: 'green' as const, shape: 'scatter' as const },
    { title: 'Tone Control', tone: 'amber' as const, shape: 'plus' as const },
    { title: 'Ready Templates', tone: 'lavender' as const, shape: 'corners' as const },
  ],
}

export const useCases = {
  eyebrow: 'use cases',
  title: ['Built for how you actually', 'create content'],
  chromeLabel: 'FOR MARKETERS',
  entries: [
    { number: '001', title: 'For marketers', chrome: 'FOR MARKETERS', tone: 'lavender' as const, shape: 'corners' as const },
    { number: '002', title: 'For founders', chrome: 'FOR FOUNDERS', tone: 'green' as const, shape: 'scatter' as const },
    { number: '003', title: 'For teams', chrome: 'FOR TEAMS', tone: 'amber' as const, shape: 'plus' as const },
  ],
}

export const howItWorks = {
  eyebrow: 'how it works',
  title: ['Turn any idea into ready-to-use', 'content in seconds'],
  caption: 'The simpler the input, the faster you get results',
  captions: [
    'The simpler the input, the faster you get results',
    'Watch your content take shape',
    'Refine your content before publishing',
  ],
  docSubject: 'Subject: Content creation without the bottleneck',
  docGreeting: 'Hey Sarah,',
  docBody: 'Turn rough ideas into publish-ready content in seconds.',
  steps: [
    { label: 'Step 1', title: 'Enter your idea' },
    { label: 'Step 2', title: 'Generate content' },
    { label: 'Step 3', title: 'Refine and publish' },
  ],
  panels: [
    { src: '/verseo/workflow.png', alt: 'Prompt and draft card in the editor', width: 1024, height: 522 },
    { src: '/steps/step-2.png', alt: 'Draft generating with structuring and tone chips', width: 1024, height: 516 },
    { src: '/steps/step-3.png', alt: 'Draft ready to refine and publish', width: 976, height: 474 },
  ],
  prompt: 'Write a LinkedIn post about saving time with AI tools for teams',
  progressLabel: 'Turning your idea into content...',
  draftPlaceholder: 'Your draft is taking shape',
  draftChip: 'Deep research',
  toolbar: ['AI Writer', 'Brand Voice', 'Rewrite', 'Summarize'],
}

export const results = {
  eyebrow: 'results',
  title: 'See the impact instantly',
  left: {
    title: 'Stay in the flow',
    kicker: 'No more switching between tools and tabs.',
    cta: 'Start Writing',
  },
  panel: {
    title: 'Ready to Publish',
    subtitle: 'Review, edit, regenerate, and export your content wherever you need it.',
    stats: [
      { label: 'LESS TIME SPENT EDITING', value: '1,535%' },
      { label: 'BRAND VOICE', value: '1,521%' },
    ],
    footerTitle: 'Content that fits anywhere',
    footerSubtitle: 'From social posts to long-form content.',
    apps: ['mail', 'x', 'instagram', 'tiktok', 'facebook', 'youtube', 'discord', 'threads', 'notes'],
  },
}

export const examples = {
  mockups: [
    {
      name: 'Sarah Chen',
      role: 'Marketing Manager',
      body: '5 ways AI can save your team hours every week',
      bullets: [
        'Less time rewriting, more time thinking',
        'Faster and clearer drafts',
        'Focus on what really matters',
        'Keep messaging consistent',
      ],
    },
    {
      to: 'Kate Johnson',
      subject: 'Content creation without the bottleneck',
      greeting: 'Hey Sarah,',
    },
    {
      name: 'Product Launch',
      rating: '4.9',
      reviews: '(20 reviews)',
      body: 'Launch your next product with clear, benefit-driven messaging that helps customers understand value instantly.',
    },
  ],
  eyebrow: 'examples',
  title: ['See what you can create', 'with ' + brand.name],
  items: [
    { title: '5 Ways AI Saves Time', badge: 'Ready to publish', tags: ['Productivity', 'AI', 'Teams'], tone: 'lavender' as const, shape: 'blob' as const },
    { title: 'Ready To Send', badge: 'Generated in 3 sec', tags: ['Campaign', 'Marketing', 'Outreach'], tone: 'lavender' as const, shape: 'corners' as const },
    { title: 'Built For Growth', badge: 'Optimized for conversion', tags: ['SaaS', 'Product', 'Copywriting'], tone: 'green' as const, shape: 'scatter' as const },
  ],
}

export const toolsStrip = {
  caption: 'Works with your favorite tools',
  tools: ['Notion', 'Slack', 'Framer', 'Google Docs', 'Zapier', 'WordPress'],
}

export const testimonials = {
  eyebrow: 'testimonials',
  title: ['Loved by teams that', 'create content every day'],
  items: [
    { rating: '4,9', name: 'Emma Rodriguez', role: 'Content Strategist' },
    { rating: '5,0', name: 'Sarah Chen', role: 'Marketing Manager' },
    { rating: '5,0', name: 'David Miller', role: 'Startup Founder' },
  ],
}

export const pricing = {
  eyebrow: 'pricing',
  title: ['Choose the plan', 'that grows with you'],
  toggle: ['Monthly', 'Annual'],
  plans: [
    {
      name: 'Starter',
      tagline: 'For individuals and freelancers',
      price: '$12',
      cta: 'Get Started',
      featured: false,
      tone: 'lavender' as const,
      shape: 'corners' as const,
      features: ['AI writing assistant', 'Essential content templates', 'Rewrite and improve text', 'Standard support'],
    },
    {
      name: 'Pro',
      tagline: 'For creators and professionals',
      price: '$29',
      cta: 'Get Started',
      featured: true,
      badge: 'Popular',
      tone: 'green' as const,
      shape: 'scatter' as const,
      features: ['Advanced AI generation', 'Brand voice controls', 'Full template library', 'Priority content tools'],
    },
    {
      name: 'Team',
      tagline: 'For agencies and growing teams',
      price: '$79',
      cta: 'Get Started',
      featured: false,
      tone: 'amber' as const,
      shape: 'plus' as const,
      features: ['Shared workspace', 'Team collaboration tools', 'Unlimited team projects', 'Priority support'],
    },
  ],
}

export const faq = {
  eyebrow: 'faq',
  title: ['Everything you need', 'to know'],
  items: [
    { q: 'What is ' + brand.name + '?' },
    { q: 'Who is ' + brand.name + ' designed for?' },
    { q: 'Do I need any writing experience?' },
    { q: 'Can I customize the generated content?' },
    { q: 'What types of content can I create?' },
    { q: 'How fast can I generate content?' },
  ],
}

export const cta = {
  eyebrow: 'ready to start?',
  title: ['Start creating', 'better content today'],
  primary: 'Get Started',
  secondary: 'Try Demo',
}

/** Scattered pixel glyphs, positioned as fractions of the section box.
 *  Values are taken from the reference at 1350. */
const glyphs = [
  { x: 0.373, y: 0.015, tone: 'amber' as const, shape: 'plus' as const, size: 40 },
  { x: 0.176, y: 0.155, tone: 'green' as const, shape: 'scatter' as const, size: 40 },
  { x: 0.805, y: 0.155, tone: 'lavender' as const, shape: 'corners' as const, size: 40 },
  { x: 0.105, y: 0.567, tone: 'lavender' as const, shape: 'corners' as const, size: 40 },
  { x: 0.876, y: 0.57, tone: 'green' as const, shape: 'scatter' as const, size: 40 },
]

export const ctaGlyphs = glyphs

export const heroGlyphs = [
  { x: 0.1756, y: 0.1246, tone: 'ink' as const, shape: 'scatter' as const, size: 40 },
  { x: 0.3807, y: 0.0711, tone: 'ink' as const, shape: 'blob' as const, size: 40 },
  { x: 0.8052, y: 0.1246, tone: 'ink' as const, shape: 'corners' as const, size: 40 },
  { x: 0.1037, y: 0.435, tone: 'ink' as const, shape: 'plus' as const, size: 40 },
  { x: 0.8815, y: 0.435, tone: 'ink' as const, shape: 'scatter' as const, size: 40 },
]

export const footer = {
  contactLabel: 'contact us through e-mail',
  newsletterLabel: 'newsletter',
  newsletterTitle: 'Stay connected',
  newsletterCta: 'Join',
  columns: [
    { label: 'resources', links: ['Privacy Policy', 'Terms of Service', '404 page'] },
    { label: 'navigation', links: ['Product', 'Use Cases', 'Examples', 'Pricing'] },
    { label: 'social', links: ['X', 'Instagram', 'Linkedin'] },
  ],
  copyright: '© 2026 ' + brand.name + ' | All Rights Reserved',
  builtWith: 'Built in Framer',
  createdBy: 'Created by Tvorba',
}

/* ------------------------------------------------------------------ */
/* 2. LONG COPY                                                        */
/*    Every paragraph below fills the same slot as the reference.      */
/*    Same length, same line count - replace the lot in one pass.      */
/* ------------------------------------------------------------------ */

export const longCopy = {
  hero:
    'Verseo helps teams, founders, and marketers generate high-quality content in seconds — without overthinking every word',

  difference:
    'See how an AI assistant replaces slow, manual writing with fast, structured content creation.',

  features: {
    subtitle: 'Create, refine, and scale content - faster and without starting from scratch.',
    cards: [
      'Improve clarity, structure, and\ntone instantly without rewriting\nfrom scratch.',
      'Start from a simple idea and turn\nit into structured, high-quality\ncontent in seconds.',
      'Keep your voice consistent\nacross every channel — from\nemails to social posts.',
      'Use proven formats for real-\nworld use cases — from ads to\nproduct descriptions.',
    ],
    kickers: ['Fix and refine in one click.', 'No more blank pages.', 'Write like your brand, every time.', 'Start faster with the right structure.'],
  },

  useCases: {
    subtitle: 'Whether you’re creating content daily or scaling it across a team,\nit adapts to your workflow.',
    entries: [
      'Create ads, emails, landing pages, and social content - without starting from\nscratch. Quickly generate multiple variations, test different angles, and adapt\nyour message for every platform in seconds.',
      'Turn a rough idea into a first draft you can send, without losing the tone that\nmade you write it down in the first place.',
      'Give everyone the same starting point, so a shared voice survives every\nhandover, review and last-minute edit.',
    ],
  },

  howItWorks: {
    subtitle: 'No complex tools or long workflows - just describe what you need,\nand it does the rest.',
    steps: [
      'Describe what you want to create in a simple prompt\n- even a rough idea works.',
      'It turns your input into structured, high-quality\ncontent in seconds.',
      'Adjust tone, edit, and use your content anywhere -\nready when you are.',
    ],
  },

  results: {
    subtitle: 'Create content faster, stay consistent across every channel,\nand achieve better results with less effort.',
    leftBody: 'Keep momentum while writing. Generate, improve, and\nexpand ideas without breaking your creative process.',
    stats: [
      'Refine and finalize content faster with AI-powered\nsuggestions and rewrites.',
      'Keep messaging aligned across emails, social\nmedia, landing pages, and campaigns.',
    ],
  },

  examples: {
    subtitle: 'From social media posts and email campaigns to product descriptions and\nad copy — generate content tailored to any channel in seconds.',
    items: [
      'Learn how modern teams use AI to streamline content creation, improve\nconsistency, and free up time for more meaningful work.',
      'Generate engaging emails with clear messaging, strong structure, and a tone\nthat matches your brand in just a few seconds.',
      'Create polished product descriptions that communicate benefits clearly, build\ntrust, and support better conversion rates.',
    ],
  },

  testimonials: {
    subtitle: 'From marketers and founders to agencies and growing teams — it helps\npeople create better content faster, without sacrificing quality or consistency.',
    quotes: [
      'We tested several tools, but this one felt the most practical. It is fast,\nintuitive, and fits naturally into the way our small team already works.',
      'It cut our content creation time in half. What used to take hours now takes\nminutes, and the quality stays consistently high.',
      'The biggest win for us is consistency. Every email, post, and product update\nsounds like it comes from the same brand voice.',
    ],
  },

  pricing: {
    subtitle: 'Whether you’re creating content solo or collaborating with a team,\nthere’s a plan designed for your workflow.',
  },

  faq: {
    subtitle: 'Whether you’re creating content solo or collaborating with a team,\nthere’s a plan designed for your workflow.',
    answers: [
      'It is an AI-powered writing assistant that helps you generate, rewrite, and\nimprove content in seconds. From emails and social posts to product descriptions\nand marketing copy, it helps you create content faster with less effort.',
      'It is built for marketers, founders, freelancers and small teams who write every\nday and would rather not start from a blank page each time.',
      'No. Plain language is enough. You describe what you need and it handles\nstructure, tone and length for you.',
      'Yes. Every draft can be edited, regenerated with a different tone, shortened, or\nexpanded until it sounds like you.',
      'Emails, social posts, landing page copy, product descriptions, ad variations and\nlong-form articles are all supported.',
      'Most drafts arrive in a few seconds. Longer pieces take a little more time, but\nyou can keep editing while they build.',
    ],
  },

  cta: 'Turn ideas into polished content in seconds. Generate, refine, and publish faster\nwith AI-powered workflows designed for modern teams.',

  footer: {
    blurb: 'Verseo helps teams create, refine, and publish high-quality content faster — without complicated workflows or endless revisions.',
  },
}

const destinations: Record<string, string> = {
  Product: '/#features', 'Contact Us': '/contact-us', '404 page': '/404',
  'Privacy Policy': '/privacy-policy', 'Terms of Service': '/terms-of-service',
  X: 'https://x.com/YTsyhanenko', Instagram: 'https://www.instagram.com/', Linkedin: 'https://www.linkedin.com/',
}

export const linkFor = (label: string) => destinations[label] ?? '/#' + label.toLowerCase().replace(/\s+/g, '-')
