/**
 * Section copy: labels, headings, ledes and the few UI strings that are
 * really sentences. Kept here so no prose lives inside a `.astro` file
 * (the repo rule in CLAUDE.md), and so the voice can be edited in one pass.
 */
export const sections = {
  work: {
    label: 'Work',
    title: 'Selected work',
    intro:
      'Each project opens to show the problem, the constraints, the approach, the result and the limitations.',
  },

  experience: {
    label: 'Experience',
    title: 'Experience',
  },

  about: {
    label: 'About',
    title: 'About',
  },

  contact: {
    label: 'Contact',
    title: 'Contact',
    intro:
      'I read everything that arrives here. I usually reply within 2 business days. If you are hiring for an AI or ML engineering role, tell me what the team is working on and what would make the first ninety days a success.',
    /** Framing for the secondary path, so the form stays the single primary. */
    emailFallback: 'Prefer email?',
    formNote: 'Your message goes straight to my inbox. No newsletter, no tracking.',
    /** Closing line: restates the real availability, no manufactured urgency. */
    closing: 'Open to remote roles, contract and freelance engagements, and to a short call about any of them.',
    /** Caption heading above the engagement facts list. */
    howIWorkLabel: 'How I work',
    /**
     * Plain facts a hiring client checks before reaching out: hours, language,
     * engagement type and focus area. Styled like the About facts list
     * (caption heading, hairline-divided lines), not a card.
     */
    howIWork: [
      'Based in Marília-SP, Brazil (UTC-3), flexible on hours and open to overlapping with US and European time zones.',
      'Async-first written communication in English.',
      'Open to full-time remote roles, contract and freelance engagements.',
      'Work: LLM agents, RAG, and security and evaluation gates.',
    ],
  },

  footer: {
    /** Rendered next to the year. Plain fact about the site itself. */
    colophon: 'Built with Astro. Archivo and IBM Plex Mono. No tracking beyond page counts.',
  },
} as const;
