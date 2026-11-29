/**
 * Registry of research write-ups shown at /research/. Each entry needs a matching HTML body at
 * src/data/research/<slug>.html (see .claude/skills/add-research-doc/SKILL.md).
 */
export type ResearchKind = 'Guide' | 'POC' | 'Benchmark' | 'Research';

export type ResearchDoc = {
  /** URL segment and body file name: /research/<slug>/ and src/data/research/<slug>.html. */
  slug: string;
  title: string;
  /** One or two sentences for the card and the meta description. */
  summary: string;
  /** One longer sentence shown under the title on the page. */
  lead: string;
  kind: ResearchKind;
  /** Short chips: stack, outcome, effort. */
  tags: string[];
  /** ISO date of the last meaningful update. */
  updated: string;
  /** Optional: where the runnable code lives, if it is public. */
  repo?: { label: string; href: string };
};

/** Newest first. */
export const researchDocs: ResearchDoc[] = [
  {
    slug: 'document-tamper-detection',
    title: 'Document Tamper Detection: A From-Scratch Pipeline, Honestly Evaluated',
    summary:
      'A proof of concept that classifies an invoice image as authentic, inpainted, pasted or inconclusive and draws a heat map of the edit, built end to end on synthetic data with a 0.7 M-parameter model.',
    lead: 'How the data generator, the three-branch TamperNet and the calibrated decision bands fit together, with result images, failure cases and the numbers: AUC 0.61 on held-out layouts and chance level on unseen ones.',
    kind: 'POC',
    tags: ['Computer vision', 'PyTorch', 'Synthetic data', 'Forensics', 'CPU only'],
    updated: '2026-11-28',
    repo: {
      label: 'kavirajkh/doc-tamper-detection',
      href: 'https://github.com/kavirajkh/doc-tamper-detection',
    },
  },
  {
    slug: 'github-markdown-comments-extension',
    title: 'Build a Browser Extension for Comments on GitHub Markdown, Stored in Discussions',
    summary:
      'A step-by-step guide to building a browser extension that adds anchored, threaded comments to GitHub markdown pages with no backend, by storing every comment as a GitHub Discussion.',
    lead: 'Why Discussions work as the comment store, then the steps: register a GitHub App, sign in with the device flow, anchor comments to selected text, highlight them again, reply and resolve.',
    kind: 'Guide',
    tags: ['Browser extension', 'Manifest V3', 'GitHub GraphQL', 'GitHub App', 'No backend'],
    updated: '2026-11-28',
  },
  {
    slug: 'pgroonga-full-text-search',
    title:
      'Full-Text Search in PostgreSQL with PGroonga: Setup, Fuzzy Search and Write-Load Performance',
    summary:
      'Work in progress. How fuzzy and weighted full-text search works in PostgreSQL with PGroonga, how it compares with OpenSearch, and what write-load testing has shown so far.',
    lead: 'Setup, SQL for plain, weighted and fuzzy search, a feature comparison with OpenSearch, and the write-load results so far. The POC is still in progress and this page will be updated.',
    kind: 'POC',
    tags: ['In progress', 'PostgreSQL 15', 'PGroonga 4.0', 'Fuzzy search', 'Load test'],
    updated: '2026-11-27',
  },
  {
    slug: 'splunk-mcp-guide',
    title: 'Build a Splunk MCP Server and Connect It to Claude Code',
    summary:
      'A step-by-step guide to building a Splunk MCP server in Python with FastMCP, so Claude Code can run log searches from plain-English questions.',
    lead: 'Ask questions about your logs in plain English and let Claude run the Splunk searches. A step-by-step guide from an empty folder to a working integration.',
    kind: 'Guide',
    tags: ['Python 3.10+', 'FastMCP', 'Splunk REST API', 'Claude Code', '~30 minutes'],
    updated: '2026-11-27',
  },
];
