/**
 * Career and education timeline, most recent first.
 *
 * Each highlight leads with its outcome or number: recruiters scan the first
 * few words of a line and stop there.
 *
 * Copy here is the audited set. Role titles, dates and figures are synced with
 * CONTENT-SOURCE.md, which records what every number rests on and what was
 * deliberately left out. No role carries an employment type or seniority
 * marker. Authorship labels ("principal author", "largest contributor") and
 * participation percentages are out of the public material by decision: they
 * measure a slice of a system rather than the system.
 */
export interface TimelineItem {
  kind: 'work' | 'education';
  role: string;
  org: string;
  logo?: string;
  /** Brand color shown on hover; the logo itself renders as an ink mask at
      rest (see Experience.astro) so it stays legible on the light canvas
      regardless of the source asset's native colors. */
  logoColor?: string;
  /** Skips the hover brand-color swap, keeping the ink silhouette: set when
      the brand color fails contrast on the hover surface (see global.css). */
  logoHoverInk?: boolean;
  period: string;
  /** City and country of the role. The method puts location on line 1,
      next to the period, because an international reader calibrates on it. */
  location?: string;
  description: string;
  highlights?: string[];
}

export const timeline: TimelineItem[] = [
  {
    kind: 'work',
    role: 'Data & AI Assistant',
    org: 'Unipac (Grupo Jacto)',
    logo: '/logos/unipac.svg',
    logoColor: '#00923F',
    period: 'Sep 2026 – Present',
    location: 'Pompeia-SP, Brazil (Hybrid)',
    description:
      'Packaging and polymers manufacturer of Grupo Jacto. Built and hardened an internal multi-agent AI platform that generates software, currently in pre-production validation.',
    highlights: [
      'Engineered a deterministic security gate (Semgrep, Trivy) to replace the model\'s self-reported verdict on generated apps, blocking all 21/21 severe findings in a 22-project pilot.',
      'Re-architected orchestration from an LLM-driven loop, where the model chose which agent ran next, into a deterministic 4-wave scheduler (LangGraph, FastAPI), with 12 of 14 end-to-end runs approved at a median cost of US$2.63 per run.',
      'Automated repair by routing each security finding back to the agent that wrote the code, resolving 14 of 21 gate failures without human input.',
      'Mitigated runaway agent behavior after a single response fired 2,179 identical tool calls, adding a 9-layer guardrail stack with call caps, a loop breaker and a circuit breaker.',
      'Isolated agent commands in Kata microVM / gVisor sandboxes, running each command in 65 ms versus 435 ms for a fresh container.',
      'Designed the event-driven runtime of a Windows desktop agent (C#, .NET, MCP) that stays on standby until scheduled jobs or conversation triggers wake it, with an approval ladder users can relax for more autonomy; piloted to automate manual work for up to 10 people.',
      'Contributed to data quality and standardization on a ~3.8 TB / ~25B-row BigQuery medallion lakehouse (288 bronze tables, 31 gold tables with ~30M rows), documenting metadata for 15+ previously undocumented tables so downstream AI agents get richer context.',
    ],
  },
  {
    kind: 'work',
    role: 'AI Engineer',
    org: 'PM Accelerator',
    logo: '/logos/pm-accelerator-mask.png',
    logoColor: '#fd6802',
    logoHoverInk: true,
    period: 'Jun 2026 – Aug 2026',
    location: 'Remote (Miami, FL, USA)',
    description:
      'U.S. AI product accelerator. Selected for Cohort 9 of its AI Engineer program, building an AI college-admissions advisor in an 8-contributor international team.',
    highlights: [
      'Led the product launch as backend AI engineer, owning the path from a student\'s question to a grounded answer: retrieval, prompt assembly, token-budgeted memory, two-tier model routing and a 90 s turn limit (Python, FastAPI, PostgreSQL, Anthropic API).',
      'Designed hybrid retrieval that ranks exact school-name and alias matches ahead of semantic search (pgvector HNSW) across ~1,800 U.S. institutions, returning "not enough data" instead of a nearest-neighbor guess.',
      'Enforced factual grounding in code with a refuse-before-call gate that skips the model call on unanswerable questions and a post-generation verifier that flags unsupported rates, costs and GPAs, so answers stay tied to retrieved records.',
      'Secured each student\'s data with ownership checks on every query, with a harness that fails the build on any cross-student leak, preventing one student from reading another\'s records.',
    ],
  },
  {
    kind: 'work',
    role: 'After-Sales – Data & Automation',
    org: 'Jacto',
    logo: '/logos/jacto.svg',
    logoColor: '#f25c1a',
    period: 'Nov 2024 – Jun 2026',
    location: 'Pompeia, Brazil',
    description:
      'Global agricultural machinery manufacturer with 5,000+ employees and presence in 100+ countries.',
    highlights: [
      'Co-led the fix that brought wrong-part returns from ~20% (2025) to 0% in 06/2026 across 150+ dealers, beating a 6% Six Sigma target and avoiding an estimated ~R$100 to 135K (~US$18K to 24K) in freight in 1H/2026, with the manual approved across the dealer network.',
      'Automated data collection across 99 regional pages (Python, Selenium, pandas, RU→EN translation, Salesforce-ready output), saving up to 5 h/day (~25 to 100 h per collection).',
      'Audited a 13,000+ part flow (~R$6.5M/semester, ~US$1.1M); the resulting manual corrected >50% of discrepancies.',
      'Synchronized 4 systems (physical count, SAP, Salesforce, platform), cutting load time from 5 to 10 min to <1 min across 20+ validated improvements.',
      'Interpreted English-Portuguese at up to 3 international live events.',
    ],
  },
  {
    kind: 'work',
    role: 'Software Engineer – Synapse Program',
    org: 'CIAg (Grupo Jacto)',
    logo: '/logos/ciag.svg',
    logoColor: '#062d63',
    period: 'Feb 2024 – Oct 2024',
    location: 'Pompeia, Brazil',
    description:
      'Agro-innovation center of Grupo Jacto; Synapse is its applied-AI program for faculty and students.',
    highlights: [
      'Led a 2 to 3 developer team building an LLM assistant with contextual RAG for faculty and students (Python, FastAPI, OpenAI API).',
      'Built the REST layer between the app and the model.',
    ],
  },
  {
    kind: 'education',
    role: 'Technology degree (CST) in Big Data for Agribusiness',
    org: 'Fatec Shunji Nishimura, Pompeia, São Paulo',
    logo: '/logos/fatec.svg',
    logoColor: 'rgb(58,84,97)',
    period: 'Jan 2024 – Dec 2026',
    location: 'Pompeia, Brazil',
    description:
      'A public applied-technology degree. Coursework covers machine learning, artificial intelligence, data structures, databases (SQL and NoSQL), APIs and microservices, cloud architecture, and statistics.',
    highlights: [
      'Certifications: Certified AI Engineer, PM Accelerator (2026) · Google Foundations of Cybersecurity (08/2026) · Introduction to Android Mobile Application Development, Meta (01/2026).',
      'Co-authored a paper accepted and presented as a poster at the 17th International Conference on Precision Agriculture and the 11th ConBAP, Porto Alegre, July 2026 (abstract #14064).',
      'Volunteer researcher on a FAPESP-funded research project (grant 2024/00985-1), the state research foundation of São Paulo.',
      'Placed 3rd out of more than 1,300 entries at the 16th FETEPS 2025, a large state science and technology fair.',
      'Languages: Portuguese (native) · English (professional working proficiency).',
    ],
  },
];
