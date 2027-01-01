/**
 * Google Search Console / Bing Webmaster Tools ownership verification
 * fallbacks. Unset by default: no token has been registered yet. If you'd
 * rather not manage an env var for a value that almost never changes, paste
 * a real token directly into one of these two literals instead of (or as a
 * fallback for) PUBLIC_GOOGLE_SITE_VERIFICATION / PUBLIC_BING_SITE_VERIFICATION
 * — see README for both methods. Do not invent a token: leave the literal
 * empty until you actually have one from Search Console / Bing Webmaster Tools.
 */
const GOOGLE_SITE_VERIFICATION_FALLBACK = 'eafSlGImU7zsPeN1OsrsNxQP5UkesB7q2nMi6A5IyIQ';
const BING_SITE_VERIFICATION_FALLBACK = '';

/**
 * Central site configuration: identity, contact, SEO.
 * Edit here to change identity, contact and SEO across the whole site.
 */
export const site = {
  // --- Identity -------------------------------------------------------------
  name: 'Lucas Gonçalves',
  initials: 'LG',
  role: 'AI Engineer',

  /**
   * Hero positioning line. It mirrors the qualifier on the served resume, the
   * LinkedIn title and the GitHub profile ("AI Engineer | LLM Agents · RAG ·
   * AI Guardrails & Evaluation") so a recruiter reading any of them finds the same
   * claim rather than two different people. It names no sector: agriculture is
   * where the work happened, which the timeline and the records already say,
   * and it is not what the work is.
   */
  headline: 'AI Engineer | LLM Agents · RAG · AI Guardrails & Evaluation',

  /**
   * One-sentence value statement under the hero subtitle. Each noun traces to
   * a timeline entry: agents and the security gate to Unipac, RAG to PM
   * Accelerator and the FAPESP project, evaluation to the FAPESP domain-gate
   * calibration, Python to all four roles.
   */
  valueStatement:
    'Building LLM agents, RAG systems, deterministic security gates, and evaluation harnesses in Python, from research prototypes to tools used by real teams.',

  /**
   * The recruiter smell test, in one line: where, which timezone, and how
   * reachable, so nobody has to email to find out.
   */
  availability: 'Marília-SP, Brazil (UTC-3) · Open to remote roles',

  /**
   * Hero proof strip. Three numbers, each defended by a record in the index or
   * by a line in the timeline — business and user impact, not test counts.
   */
  heroStats: [
    {
      eyebrow: 'Validation Cost',
      value: '~R$200K → ~R$3K',
      label:
        'Cut project idea-validation cost from ~R$200K (~US$35K) over ~6 months to ~R$3K (~US$530) in under 2 weeks, by instrumenting per-run cost across 13 end-to-end multi-agent runs.',
    },
    {
      eyebrow: 'Security Gate',
      value: '21/21',
      label:
        'Blocked all 21 severe findings in a 22-project pilot with a deterministic security gate (Semgrep, Trivy) instead of the model\'s self-reported verdict.',
    },
    {
      eyebrow: 'RAG Domain Gate',
      value: '96.7% TPR',
      label:
        'Calibrated a FAPESP soil-fertility RAG agent domain gate to 96.7% TPR / 3.3% FPR over 120 labeled questions so it answers only inside its domain.',
    },
  ],

  // --- Contact & social -----------------------------------------------------
  email: 'lucassg2015@gmail.com',
  github: 'https://github.com/LukeSantossz',
  linkedin: 'https://www.linkedin.com/in/lucas-goncalvessz/',
  huggingface: 'https://huggingface.co/Luke254',

  // --- Assets ---------------------------------------------------------------
  resumePath: '/Lucas_Goncalves_CV.pdf', // resume served from public/Lucas_Goncalves_CV.pdf; vercel.json redirects the old /my_resume.pdf path here
  ogImage: '/og-image-v7.png', // social share image at public/og-image-v7.png (v7: light redesign; old filename kept for any stale links)

  /** Browser tab label. Short; the descriptive title goes to og:title. Layout.astro renders this as <title>. */
  tabTitle: 'Lucas Gonçalves · AI Engineer | LLM Agents, RAG, AI Guardrails & Evaluation',

  // --- Integrations ---------------------------------------------------------
  /**
   * Web3Forms access key for the contact form. Public by design (it ships in
   * the form HTML and is submitted from the browser). Set
   * PUBLIC_WEB3FORMS_KEY per environment; an empty value degrades the form to
   * an email-only CTA rather than posting an invalid key (see Contact.astro).
   */
  web3formsKey:
    import.meta.env.PUBLIC_WEB3FORMS_KEY ?? 'efb07a21-8678-4d14-aa17-27262fd76ad3',

  /**
   * hCaptcha sitekey (optional). When set, the form renders the widget and
   * loads the hCaptcha script; add the matching secret in the Web3Forms
   * dashboard so the token is validated. Empty means no captcha.
   */
  hcaptchaSitekey: import.meta.env.PUBLIC_HCAPTCHA_SITEKEY ?? '',

  // --- SEO ------------------------------------------------------------------
  seoTitle: 'Lucas Gonçalves · AI Engineer | LLM Agents, RAG, AI Guardrails & Evaluation',
  seoDescription:
    'Lucas Gonçalves, AI Engineer based in Marília-SP, Brazil, open to remote roles. LLM agents, RAG and AI guardrails with measured evaluation. Case studies, code and CV.',

  /**
   * Google Search Console / Bing Webmaster Tools ownership verification.
   * Prefers the PUBLIC_GOOGLE_SITE_VERIFICATION / PUBLIC_BING_SITE_VERIFICATION
   * env vars; falls back to the literals above when an env var is unset, so a
   * token can be set either way. Layout.astro renders the matching meta tag
   * only when a value is present from either path, so an unconfigured deploy
   * renders neither tag.
   */
  googleSiteVerification:
    import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION ?? GOOGLE_SITE_VERIFICATION_FALLBACK,
  bingSiteVerification:
    import.meta.env.PUBLIC_BING_SITE_VERIFICATION ?? BING_SITE_VERIFICATION_FALLBACK,
} as const;
