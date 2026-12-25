import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  builders: number;
  users: number;
  responsesK: number;
  cycle: BillingCycle;
  persona: string;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "retool-vs-appsmith-oss", a: "retool", b: "appsmith-oss", title: "Retool vs Appsmith", focus: "Dual-seat commercial builder vs Apache-2.0 self-hosted stack" },
  { slug: "retool-vs-tooljet-oss", a: "retool", b: "tooljet-oss", title: "Retool vs ToolJet", focus: "Builder + user fees vs AGPL-3.0 open-source apps" },
  { slug: "retool-vs-budibase", a: "retool", b: "budibase", title: "Retool vs Budibase", focus: "Dual-seat SaaS scaling vs flat cloud tier" },
  { slug: "retool-vs-ui-bakery", a: "retool", b: "ui-bakery", title: "Retool vs UI Bakery", focus: "Builder+user charges vs $20 builder-only seats" },
  { slug: "retool-vs-jet-admin", a: "retool", b: "jet-admin", title: "Retool vs Jet Admin", focus: "Per-seat internal tools vs flat starter tier" },
  { slug: "airtable-vs-smartsuite", a: "airtable", b: "smartsuite", title: "Airtable vs SmartSuite", focus: "$20 Team seats vs $15 SmartSuite Team seats" },
  { slug: "airtable-vs-baserow", a: "airtable", b: "baserow", title: "Airtable vs Baserow", focus: "$20 per-seat vs $10 Premium database seats" },
  { slug: "airtable-vs-nocodb", a: "airtable", b: "nocodb", title: "Airtable vs NocoDB", focus: "Team $20 seats vs Plus $12 per-seat SaaS" },
  { slug: "airtable-vs-rows-com", a: "airtable", b: "rows-com", title: "Airtable vs Rows", focus: "App-base seats vs $6 spreadsheet team seats" },
  { slug: "baserow-vs-nocodb", a: "baserow", b: "nocodb", title: "Baserow vs NocoDB", focus: "$10 Premium vs $12 Plus cloud table seats" },
  { slug: "softr-vs-glide", a: "softr", b: "glide", title: "Softr vs Glide", focus: "Pro $99 flat portal vs $25–$125 glide tiers" },
  { slug: "softr-vs-noloco", a: "softr", b: "noloco", title: "Softr vs Noloco", focus: "Flat operational portal vs $65+ seat-addon portal" },
  { slug: "softr-vs-stacker", a: "softr", b: "stacker", title: "Softr vs Stacker", focus: "Basic/Pro/Business tiers vs $79/$179/$349 flat" },
  { slug: "glide-vs-bubble", a: "glide", b: "bubble", title: "Glide vs Bubble", focus: "Internal app tiers vs $32/$119/$349 web app plans" },
  { slug: "bubble-vs-flutterflow", a: "bubble", b: "flutterflow", title: "Bubble vs FlutterFlow", focus: "Flat web app tier vs $29/mo builder seat" },
  { slug: "bubble-vs-weweb", a: "bubble", b: "weweb", title: "Bubble vs WeWeb", focus: "Full-stack Starter $32 vs $20 frontend workspace" },
  { slug: "adalo-vs-flutterflow", a: "adalo", b: "flutterflow", title: "Adalo vs FlutterFlow", focus: "$52/mo flat mobile app vs $29/mo builder plan" },
  { slug: "knack-vs-caspio", a: "knack", b: "caspio", title: "Knack vs Caspio", focus: "$49 SMB database apps vs $270 enterprise starter" },
  { slug: "xano-vs-weweb", a: "xano", b: "weweb", title: "Xano vs WeWeb", focus: "$85 backend API tier vs $20 visual frontend" },
  { slug: "miniextensions-vs-softr", a: "miniextensions", b: "softr", title: "miniExtensions vs Softr", focus: "$19 Airtable portal add-on vs full portal suite" },
  { slug: "typeform-vs-tally-so", a: "typeform", b: "tally-so", title: "Typeform vs Tally", focus: "$28 100-response Basic vs $24 Pro unlimited base" },
  { slug: "typeform-vs-fillout", a: "typeform", b: "fillout", title: "Typeform vs Fillout", focus: "$28 capped responses vs free 1,000 + $15 Starter" },
  { slug: "typeform-vs-jotform", a: "typeform", b: "jotform", title: "Typeform vs Jotform", focus: "$28 Basic interactive vs $34 Bronze submissions" },
  { slug: "fillout-vs-tally-so", a: "fillout", b: "tally-so", title: "Fillout vs Tally", focus: "$15 Starter flat tier vs $24 Pro annual plan" },
  { slug: "jotform-vs-paperform", a: "jotform", b: "paperform", title: "Jotform vs Paperform", focus: "$34 Bronze tier vs $20 Essentials landing forms" },
  { slug: "youform-vs-typeform", a: "youform", b: "typeform", title: "Youform vs Typeform", focus: "$20 annual Pro vs $28 capped Typeform Basic" },
  { slug: "gravity-forms-vs-wpforms", a: "gravity-forms", b: "wpforms", title: "Gravity Forms vs WPForms", focus: "$59/yr WordPress license vs $49.50 promo tier" },
  { slug: "formspree-vs-sheetdb", a: "formspree", b: "sheetdb", title: "Formspree vs SheetDB", focus: "$10 form endpoint vs $25.49 Sheets REST API" },
  { slug: "appsmith-oss-vs-tooljet-oss", a: "appsmith-oss", b: "tooljet-oss", title: "Appsmith vs ToolJet", focus: "Apache-2.0 vs AGPL-3.0 self-hosted admin builders" },
  { slug: "refine-oss-vs-react-admin-oss", a: "refine-oss", b: "react-admin-oss", title: "Refine vs React Admin", focus: "MIT React headless frameworks for custom portals" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-1b-0u-annual", title: "Solo maker · 1 builder (annual)", builders: 1, users: 0, responsesK: 1, cycle: "annual", persona: "Founder shipping an MVP portal or client intake form" },
  { slug: "solo-1b-0u-monthly", title: "Solo maker · 1 builder (monthly)", builders: 1, users: 0, responsesK: 1, cycle: "monthly", persona: "Short-term prototype before switching to annual billing" },
  { slug: "tiny-2b-5u-annual", title: "Micro ops · 2b · 5 users (annual)", builders: 2, users: 5, responsesK: 5, cycle: "annual", persona: "Early startup replacing shared spreadsheets with apps" },
  { slug: "tiny-2b-5u-monthly", title: "Micro ops · 2b · 5 users (monthly)", builders: 2, users: 5, responsesK: 5, cycle: "monthly", persona: "Evaluating dual-seat vs flat-tier monthly cash flow" },
  { slug: "ops-3b-20u-annual", title: "Ops team · 3b · 20 users (annual)", builders: 3, users: 20, responsesK: 10, cycle: "annual", persona: "Core operations team running internal admin panels" },
  { slug: "ops-3b-20u-monthly", title: "Ops team · 3b · 20 users (monthly)", builders: 3, users: 20, responsesK: 10, cycle: "monthly", persona: "Checking annual discount impact on 23 total seats" },
  { slug: "agency-4b-15u-annual", title: "Agency · 4b · 15 users (annual)", builders: 4, users: 15, responsesK: 15, cycle: "annual", persona: "Client portal workspace separating builders from staff" },
  { slug: "agency-4b-15u-monthly", title: "Agency · 4b · 15 users (monthly)", builders: 4, users: 15, responsesK: 15, cycle: "monthly", persona: "Project-based agency billed month to month" },
  { slug: "revops-5b-30u-annual", title: "RevOps · 5b · 30 users (annual)", builders: 5, users: 30, responsesK: 25, cycle: "annual", persona: "Sales and marketing ops running bases and intake forms" },
  { slug: "revops-5b-30u-monthly", title: "RevOps · 5b · 30 users (monthly)", builders: 5, users: 30, responsesK: 25, cycle: "monthly", persona: "Comparing per-user bases against flat-tier portals" },
  { slug: "support-2b-40u-annual", title: "Support ops · 2b · 40 users (annual)", builders: 2, users: 40, responsesK: 20, cycle: "annual", persona: "Few builders supporting a wide agent viewer team" },
  { slug: "support-2b-40u-monthly", title: "Support ops · 2b · 40 users (monthly)", builders: 2, users: 40, responsesK: 20, cycle: "monthly", persona: "High viewer-to-builder ratio stress test" },
  { slug: "smb-5b-50u-annual", title: "SMB · 5b · 50 users (annual)", builders: 5, users: 50, responsesK: 30, cycle: "annual", persona: "Growing company standardizing on low-code operations" },
  { slug: "smb-5b-50u-monthly", title: "SMB · 5b · 50 users (monthly)", builders: 5, users: 50, responsesK: 30, cycle: "monthly", persona: "Monthly budget ceiling before self-hosting evaluation" },
  { slug: "midmarket-10b-100u-annual", title: "Mid-market · 10b · 100 users (annual)", builders: 10, users: 100, responsesK: 50, cycle: "annual", persona: "Multi-department internal tool and database rollout" },
  { slug: "midmarket-10b-100u-monthly", title: "Mid-market · 10b · 100 users (monthly)", builders: 10, users: 100, responsesK: 50, cycle: "monthly", persona: "Per-seat annual savings benchmark at 110 total seats" },
  { slug: "enterprise-20b-250u-annual", title: "Enterprise · 20b · 250 users (annual)", builders: 20, users: 250, responsesK: 100, cycle: "annual", persona: "Large org comparing Retool dual seats vs Apache-2.0 OSS" },
  { slug: "intake-1b-10u-50k-annual", title: "Form intake · 50k resp/mo (annual)", builders: 1, users: 10, responsesK: 50, cycle: "annual", persona: "High-volume customer onboarding and registration forms" },
  { slug: "intake-1b-5u-10k-annual", title: "Form intake · 10k resp/mo (annual)", builders: 1, users: 5, responsesK: 10, cycle: "annual", persona: "SMB lead capture comparing Fillout, Tally, and Typeform" },
  { slug: "devteam-8b-40u-annual", title: "Dev team · 8b · 40 users (annual)", builders: 8, users: 40, responsesK: 10, cycle: "annual", persona: "Engineering team choosing Retool, UI Bakery, or Refine" },
  { slug: "portal-3b-100u-annual", title: "Wide portal · 3b · 100 users (annual)", builders: 3, users: 100, responsesK: 20, cycle: "annual", persona: "External-user ratio check across flat vs per-seat apps" },
  { slug: "sheets-2b-15u-annual", title: "Spreadsheet ops · 2b · 15 users", builders: 2, users: 15, responsesK: 5, cycle: "annual", persona: "Teams moving from Sheets to Airtable, Baserow, or NocoDB" },
  { slug: "wp-forms-1b-2u-annual", title: "WordPress forms · 1b · 2 users", builders: 1, users: 2, responsesK: 10, cycle: "annual", persona: "Site operators choosing Gravity Forms, WPForms, or Fluent" },
  { slug: "oss-eval-15b-150u-annual", title: "OSS vs SaaS · 15b · 150 users", builders: 15, users: 150, responsesK: 50, cycle: "annual", persona: "Benchmarking $0 clean-SPDX license cost at 165 seats" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "internal-tools-and-builder-seat-pricing-2026",
    titleEn: "2026 Internal Tools & Builder-Seat Pricing Guide",
    titleZh: "2026 内部后台工具与搭建席位定价指南",
    summaryEn: "Dual-seat math for Retool ($10/$5 Team, $50/$15 Business) vs UI Bakery, Jet Admin, Budibase, and Xano.",
    summaryZh: "拆解 Retool 双席位计价，以及 UI Bakery、Jet Admin、Budibase 与 Xano 的团队扩招成本。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "nocode-apps-and-client-portals-pricing-2026",
    titleEn: "2026 No-Code App Builders & Client Portals Pricing Guide",
    titleZh: "2026 无代码应用构建与客户门户定价指南",
    summaryEn: "Flat-tier vs seat add-ons across Softr, Glide, Bubble, FlutterFlow, WeWeb, Adalo, Noloco, Stacker, Knack, and Caspio.",
    summaryZh: "对比 Softr、Glide、Bubble、FlutterFlow、WeWeb、Adalo、Noloco、Stacker、Knack 与 Caspio 的分档价格。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "spreadsheet-databases-and-form-builders-pricing-2026",
    titleEn: "2026 Spreadsheet Databases & Form Builders Pricing Guide",
    titleZh: "2026 表格数据库与在线表单定价指南",
    summaryEn: "Per-seat Airtable/SmartSuite/Baserow/NocoDB/Rows math plus flat-fee Typeform, Fillout, Tally, Jotform, and WordPress form licenses.",
    summaryZh: "对比 Airtable、SmartSuite、Baserow、NocoDB、Rows 与 Typeform、Fillout、Tally、Jotform 及 WordPress 表单年授权费用。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "open-source-nocode-and-forms-audit-2026",
    titleEn: "2026 Open-Source No-Code & Forms SPDX Audit",
    titleZh: "2026 开源无代码与表单 SPDX 许可核验报告",
    summaryEn: "All 19 clean-SPDX repositories (330,664 combined stars; 17 active + 2 archived) plus 11 probed NOASSERTION projects.",
    summaryZh: "盘点 19 个明确 SPDX 许可的开源项目（合计 330,664 星标，含 17 个活跃与 2 个归档）及 11 个许可标识不明项目。",
    publishedDate: "2026-12-25",
  },
];
