/**
 * The stack rendered in About, grouped into five thematic blocks.
 *
 * Grouped rather than flat on the argument in the positioning method: a
 * labeled set shows curation, a flat list of everything shows its absence.
 * The blocks and their contents mirror the Skills section of the audited CV,
 * so a recruiter reading both finds the same claim twice rather than two
 * different ones. Twenty-five entries, which is the ceiling.
 *
 * This is still an index, not evidence: every entry also appears inside the
 * record of the project that used it, which is where it carries context.
 */
export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'SQL', 'TypeScript', 'Go', 'C#'],
  },
  {
    label: 'Frameworks',
    items: ['FastAPI', 'LangGraph', '.NET', 'Flutter', 'Model Context Protocol (MCP)'],
  },
  {
    label: 'Cloud & Data',
    items: ['GCP (BigQuery)', 'PostgreSQL/pgvector', 'Qdrant', 'Docker'],
  },
  {
    label: 'Tools',
    items: [
      'Git',
      'GitHub Actions (CI)',
      'pytest',
      'pandas',
      'Semgrep',
      'Trivy',
      'Ollama',
      'Anthropic API (Claude)',
    ],
  },
  {
    label: 'Soft Skills',
    items: [
      'Remote collaboration across time zones',
      'Asynchronous written communication',
      'English communication in international teams',
    ],
  },
];
