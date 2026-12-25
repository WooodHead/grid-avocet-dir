import { useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  bySlug,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type BillingCycle,
} from "../lib/catalog";
import type { GuideDoc } from "../lib/guides";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";

export function ToolDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const tool = bySlug.get(slug);
  const [builders, setBuilders] = useState(3);
  const [users, setUsers] = useState(20);
  const [responsesK, setResponsesK] = useState(10);
  const [cycle, setCycle] = useState<BillingCycle>("annual");

  if (!tool) return null;
  const est = estimateMonthly(tool, { builders, users, responsesK, cycle });
  const related = items.filter((it) => it.cat === tool.cat && it.slug !== tool.slug).slice(0, 6);

  return (
    <main className="ga-main">
      <p style={{ margin: "0 0 14px" }}>
        <a href={localizePath("/", locale)}>← {m.toolBack}</a>
      </p>
      <div className="ga-two-col">
        <div className="ga-panel">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <img className="ga-logo" src={logoPath(tool.slug)} alt="" width={36} height={36} style={{ width: 36, height: 36 }} />
            <div>
              <h1 style={{ fontSize: 28, marginBottom: 4 }}>{tool.name}</h1>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="ga-badge ga-badge-teal">{modelLabel(tool.model, m)}</span>
                <span className="ga-badge ga-badge-muted">{categoryLabel(tool.cat, m)}</span>
              </div>
            </div>
          </div>
          <img
            src={previewPath(tool.slug)}
            alt={`${tool.name} official preview`}
            style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", borderRadius: 8, border: "1px solid var(--ga-border)", marginBottom: 16 }}
          />
          <p style={{ margin: "0 0 16px", lineHeight: 1.65 }}>{tool.desc}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a className="ga-btn ga-btn-teal" href={tool.url} target="_blank" rel="noopener noreferrer">{m.toolVisitSite}</a>
            <a className="ga-btn ga-btn-secondary" href={tool.pricingUrl} target="_blank" rel="noopener noreferrer">{m.toolVisitPricing}</a>
          </div>
        </div>

        <div className="ga-panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ fontSize: 22 }}>{tool.rate ? tool.rate.planName : tool.oss ? m.modelOss : m.unitQuote}</h2>
          {tool.rate ? (
            <>
              <div className="ga-calc-grid">
                <label className="ga-field">
                  <span className="ga-field-label">{m.buildersLabel}</span>
                  <input className="ga-input ga-mono" type="number" min={1} max={5000} value={builders} onChange={(e) => setBuilders(Math.max(1, Number(e.target.value) || 1))} />
                </label>
                <label className="ga-field">
                  <span className="ga-field-label">{m.usersLabel}</span>
                  <input className="ga-input ga-mono" type="number" min={0} max={100000} value={users} onChange={(e) => setUsers(Math.max(0, Number(e.target.value) || 0))} />
                </label>
                <label className="ga-field">
                  <span className="ga-field-label">{m.responsesLabel}</span>
                  <input className="ga-input ga-mono" type="number" min={0} max={100000} value={responsesK} onChange={(e) => setResponsesK(Math.max(0, Number(e.target.value) || 0))} />
                </label>
                <div className="ga-field">
                  <span className="ga-field-label">{m.cycleLabel}</span>
                  <div className="ga-seg">
                    <button type="button" className={cycle === "annual" ? "is-active" : undefined} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                    <button type="button" className={cycle === "monthly" ? "is-active" : undefined} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
                  </div>
                </div>
              </div>
              <div style={{ paddingTop: 12, borderTop: "1px solid var(--ga-border)" }}>
                <span className="ga-est-label">{fmt(m.toolEstAtCurrent, { bld: builders, usr: users, rk: responsesK, cycle: cycle === "annual" ? m.cycleAnnual : m.cycleMonthly })}</span>
                <div className="ga-est-value ga-mono">{est !== null ? `${formatMoney(est)}${m.perMoSuffix}` : "—"}</div>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ga-ink-muted)" }}><strong>{m.toolPricingNote}:</strong> {tool.rate.note}</p>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--ga-ink-muted)" }}>{m.toolVerifiedDate}: <span className="ga-mono">{tool.rate.verifiedDate}</span></p>
            </>
          ) : tool.oss ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <p style={{ margin: 0 }}><strong>{m.toolOssLicense}:</strong> <span className="ga-mono">{tool.oss.license}</span></p>
              <p style={{ margin: 0 }}><strong>{m.toolOssStars}:</strong> <span className="ga-mono">{tool.oss.stars.toLocaleString("en-US")}</span></p>
              <p style={{ margin: 0 }}><strong>{m.updatedLabel}:</strong> <span className="ga-mono">{tool.oss.pushedAt}</span></p>
              {tool.oss.archived && <span className="ga-badge ga-badge-amber" style={{ alignSelf: "flex-start" }}>Archived</span>}
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ga-ink-muted)" }}>Self-hosted software license cost is $0; hosting, backups, authentication setup, and internal security reviews apply separately.</p>
            </div>
          ) : (
            <p style={{ margin: 0, color: "var(--ga-ink-muted)" }}>This vendor requires a custom sales quote. Confirm seat definitions, submission caps, SSO add-ons, and contract length directly on the vendor site.</p>
          )}
        </div>
      </div>

      <section className="ga-oss-section">
        <div className="ga-section-head"><h2>{m.toolRelated}</h2></div>
        <div className="ga-three-col">
          {related.map((it) => (
            <a key={it.slug} className="ga-oss-card" href={localizePath(`/tools/${it.slug}`, locale)} style={{ color: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <img className="ga-logo" src={logoPath(it.slug)} alt="" width={24} height={24} />
                <strong>{it.name}</strong>
              </div>
              <span style={{ fontSize: 12.5, color: "var(--ga-ink-muted)" }}>{modelLabel(it.model, m)}</span>
            </a>
          ))}
        </div>
      </section>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function CompareIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="ga-main">
      <div className="ga-sub-head">
        <h1>{m.compareTitle}</h1>
        <p>{m.compareSub}</p>
      </div>
      <div className="ga-three-col">
        {COMPARE_PAIRS.map((p) => (
          <a key={p.slug} className="ga-oss-card" href={localizePath(`/compare/${p.slug}`, locale)} style={{ color: "inherit" }}>
            <strong style={{ fontSize: 15.5 }}>{p.title}</strong>
            <span style={{ fontSize: 13, color: "var(--ga-ink-muted)" }}>{p.focus}</span>
          </a>
        ))}
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function CompareDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const preset = COMPARE_PAIRS.find((p) => p.slug === slug);
  const parts = slug.split("-vs-");
  const a = bySlug.get(preset?.a || parts[0] || "");
  const b = bySlug.get(preset?.b || parts[1] || "");
  const sampleInput = { builders: 3, users: 20, responsesK: 10, cycle: "annual" as const };

  return (
    <main className="ga-main">
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/compare", locale)}>← {m.navCompare}</a></p>
      {a && b ? (
        <>
          <div className="ga-sub-head">
            <h1>{a.name} vs {b.name}</h1>
            <p>{preset?.focus || m.compareSub}</p>
          </div>
          <div className="ga-table-wrap">
            <table className="ga-table">
              <thead>
                <tr>
                  <th>{m.colPlatform}</th>
                  <th>{m.colCategory}</th>
                  <th>{m.colModel}</th>
                  <th>{m.colUnit}</th>
                  <th>{m.colRate}</th>
                  <th>3b · 20u · annual</th>
                </tr>
              </thead>
              <tbody>
                {[a, b].map((it) => {
                  const est = estimateMonthly(it, sampleInput);
                  return (
                    <tr key={it.slug}>
                      <td><a href={localizePath(`/tools/${it.slug}`, locale)}><strong>{it.name}</strong></a></td>
                      <td>{categoryLabel(it.cat, m)}</td>
                      <td>{modelLabel(it.model, m)}</td>
                      <td>{it.model === "oss" ? m.modelOss : it.rate ? unitLabel(it.rate.unit, m) : m.unitQuote}</td>
                      <td className="ga-mono">{it.rate ? formatMoney(it.rate.annualMonthly) : it.oss?.license || "—"}</td>
                      <td className="ga-mono" style={{ fontWeight: 700 }}>{est === null ? "—" : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="ga-two-col" style={{ marginTop: 18 }}>
            {[a, b].map((it) => (
              <div key={it.slug} className="ga-panel">
                <h2 style={{ fontSize: 20, marginBottom: 8 }}>{it.name}</h2>
                <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--ga-ink-muted)" }}>{it.rate?.note || it.desc}</p>
                <a className="ga-btn ga-btn-secondary" href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{m.toolVisitPricing}</a>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="ga-panel"><p>{m.compareSelectTwo}</p></div>
      )}
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="ga-main">
      <div className="ga-sub-head">
        <h1>{m.budgetTitle}</h1>
        <p>{m.budgetSub}</p>
      </div>
      <div className="ga-three-col">
        {BUDGET_SCENARIOS.map((sc) => {
          const band = middleRange(sc);
          return (
            <a key={sc.slug} className="ga-oss-card" href={localizePath(`/budget/${sc.slug}`, locale)} style={{ color: "inherit" }}>
              <strong style={{ fontSize: 15.5 }}>{sc.title}</strong>
              <span style={{ fontSize: 13, color: "var(--ga-ink-muted)" }}>{sc.persona}</span>
              <span className="ga-mono" style={{ fontWeight: 700, color: "var(--ga-teal)" }}>
                {formatMoney(band.low)} – {formatMoney(band.high)}{m.perMoSuffix}
              </span>
            </a>
          );
        })}
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const sc = BUDGET_SCENARIOS.find((s) => s.slug === slug);
  if (!sc) return <BudgetIndexView locale={locale} m={m} />;
  const rows = items
    .filter((it) => it.rate !== null || it.model === "oss")
    .map((it) => ({ it, est: estimateMonthly(it, sc) ?? 0 }))
    .sort((a, b) => a.est - b.est);
  const band = middleRange(sc);
  return (
    <main className="ga-main">
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/budget", locale)}>← {m.navBudget}</a></p>
      <div className="ga-sub-head">
        <h1>{sc.title}</h1>
        <p>{sc.persona} · {m.estLabel}: <strong className="ga-mono">{formatMoney(band.low)} – {formatMoney(band.high)}{m.perMoSuffix}</strong></p>
      </div>
      <div className="ga-table-wrap">
        <table className="ga-table">
          <thead>
            <tr>
              <th>{m.colPlatform}</th>
              <th>{m.colCategory}</th>
              <th>{m.colUnit}</th>
              <th>{m.colEstMo}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ it, est }) => (
              <tr key={it.slug}>
                <td><a href={localizePath(`/tools/${it.slug}`, locale)}><strong>{it.name}</strong></a></td>
                <td>{categoryLabel(it.cat, m)}</td>
                <td>{it.model === "oss" ? m.modelOss : it.rate ? unitLabel(it.rate.unit, m) : m.unitQuote}</td>
                <td className="ga-mono" style={{ fontWeight: 600 }}>{est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuidesIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const isZh = locale === "zh" || locale === "zh-tw";
  return (
    <main className="ga-main">
      <div className="ga-sub-head">
        <h1>{m.guidesTitle}</h1>
        <p>{m.guidesSub}</p>
      </div>
      {locale !== "en" && locale !== "zh" && (
        <p style={{ fontSize: 13.5, color: "var(--ga-ink-muted)", marginBottom: 16 }}>{m.guidesBilingualNotice}</p>
      )}
      <div className="ga-two-col">
        {GUIDES.map((g) => (
          <a key={g.slug} className="ga-panel" href={localizePath(`/guides/${g.slug}`, isZh ? "zh" : "en")} style={{ color: "inherit", display: "flex", flexDirection: "column", gap: 8 }}>
            <span className="ga-mono" style={{ fontSize: 12, color: "var(--ga-ink-muted)" }}>{g.publishedDate}</span>
            <h2 style={{ fontSize: 20 }}>{isZh ? g.titleZh : g.titleEn}</h2>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ga-ink-muted)" }}>{isZh ? g.summaryZh : g.summaryEn}</p>
          </a>
        ))}
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuideDetailView(props: { doc: GuideDoc | null; locale: SiteLocale; m: Messages }) {
  const { doc, locale, m } = props;
  if (!doc) {
    return (
      <main className="ga-main">
        <div className="ga-panel"><p>{m.loadingText}</p></div>
      </main>
    );
  }
  return (
    <main className="ga-main">
      <article className="ga-guide-article">
        <p style={{ margin: "0 0 12px" }}><a href={localizePath("/guides", locale)}>← {m.navGuides}</a></p>
        <div className="ga-sub-head">
          <span className="ga-mono" style={{ fontSize: 12.5, color: "var(--ga-ink-muted)" }}>{doc.publishedDate}</span>
          <h1 style={{ marginTop: 6 }}>{doc.title}</h1>
          {doc.subtitle && <p>{doc.subtitle}</p>}
        </div>
        {doc.disclaimer && <aside className="ga-disclaimer" style={{ marginTop: 0, marginBottom: 22 }}>{doc.disclaimer}</aside>}
        {doc.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
            {sec.bullets && (
              <ul>{sec.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
            )}
            {sec.table && (
              <div className="ga-table-wrap" style={{ marginTop: 12 }}>
                <table className="ga-table">
                  <thead>
                    <tr>{sec.table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((r, ri) => (
                      <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
        {doc.faqs && doc.faqs.length > 0 && (
          <section>
            <h2>{m.guideFaq}</h2>
            {doc.faqs.map((f, i) => (
              <div key={i} className="ga-panel" style={{ marginBottom: 10 }}>
                <strong style={{ display: "block", marginBottom: 6 }}>{f.q}</strong>
                <p style={{ margin: 0, color: "var(--ga-ink-muted)" }}>{f.a}</p>
              </div>
            ))}
          </section>
        )}
        {doc.sources && doc.sources.length > 0 && (
          <section>
            <h2>{m.guideSources}</h2>
            <ul>
              {doc.sources.map((s, i) => (
                <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
