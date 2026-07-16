import { defineTool } from "@lovable.dev/mcp-js";

const experience = [
  {
    period: "Aug 2025 — Present",
    role: "Business Analyst, Mainstreet Customer Management Strategy",
    org: "Capital One",
    blurb:
      "Built Tableau dashboards tracking 6 months of performance across 360K accounts for a $100M customer valuation model test. Developed a customer-level min-max valuation formula for Quicksilver, Platinum, and VentureOne by analyzing 40M+ rows of statement data in SQL. Shipped a GitHub SQL script library — documented and QA'd with Gemini — now adopted by 20+ analysts across 5 teams.",
    tags: ["SQL", "Tableau", "GitHub", "Gemini"],
  },
  {
    period: "Jul 2024 — Dec 2024",
    role: "Associate Intern",
    org: "Stax",
    blurb:
      "Led primary research across 4 commercial due diligence projects — sourced 5K+ candidates and ran 80+ expert interviews. Provided sell-side diligence to a global investment bank on a $1.5B automation services sale, including a 400-response customer survey and whitespace analysis. Validated investment hypotheses on a $1.2B HVAC distributor for a PE fund.",
    tags: ["Due Diligence", "Market Sizing", "Survey Design"],
  },
  {
    period: "Sep 2023 — Jun 2024",
    role: "Director of Growth Strategy",
    org: "CareWallet",
    blurb:
      "Engineered the GTM and financial strategy for a HIPAA-compliant B2B SaaS startup. Engaged accelerators, pre-seed investors, and 1000+ potential end users to validate the business model and support MVP development. Ran discovery with 6 cyber insurance carriers to inform a build-vs-buy decision and the preliminary pricing model.",
    tags: ["GTM", "B2B SaaS", "HealthTech"],
  },
  {
    period: "Jan 2023 — Jun 2023",
    role: "Management Consultant Intern",
    org: "PricewaterhouseCoopers",
    blurb:
      "Supported a ~$600K IT system implementation sale for a university's EPM function through Tableau dashboarding. Managed data migration across 4 sub-teams and 30 stakeholders during the sign-to-close of a $15B+ PharmaCo carve-out. Synthesized 2K+ datapoints from process intelligence surveys for a $20B+ medical devices manufacturer.",
    tags: ["Tableau", "Carve-out", "EPM"],
  },
  {
    period: "Jan 2022 — Jul 2022",
    role: "Digital Health Knowledge Intern",
    org: "Boston Consulting Group",
    blurb:
      "Codified proprietary insights across client contexts, including a customer journey map for a digital clinic. Coordinated with 80+ research teams on urgent asks. Owned 5 content workstreams and led a GUI revamp that lifted target stakeholder engagement on the topic microsite by ~15%.",
    tags: ["Digital Health", "Research", "Excel"],
  },
];

export default defineTool({
  name: "get_experience",
  title: "Get work experience",
  description: "Get Kevin Shao's professional work experience history.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(experience, null, 2) }],
    structuredContent: { experience },
  }),
});
