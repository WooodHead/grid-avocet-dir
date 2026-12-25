import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type BillingCycle,
  type CategoryId,
  type NoCodeTool,
} from "../lib/catalog";
import { PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";
import type { DiscoveredRepo } from "../worker/discovery";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startGoogleSignIn } = useAccount();

  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [pricingFilter, setPricingFilter] = useState<"all" | "commercial" | "freemium" | "oss" | "quote">("all");
  const [sortBy, setSortBy] = useState<"recommended" | "lowest" | "highest" | "name">("recommended");
  const [viewMode, setViewMode] = useState<"rows" | "table">("rows");
  const [query, setQuery] = useState("");
  const [shownLimit, setShownLimit] = useState(24);

  const [builders, setBuilders] = useState(3);
  const [users, setUsers] = useState(20);
  const [responsesK, setResponsesK] = useState(10);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [presetMsg, setPresetMsg] = useState<string | null>(null);

  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredRepo[]>([]);

  useEffect(() => {
    trackEvent("directory_visit", "/", locale);
    fetch("/api/discovery/items")
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { items?: DiscoveredRepo[] } | null;
        if (d?.items) setDiscovered(d.items);
      })
      .catch(() => {});
  }, [locale]);

  const input = useMemo(() => ({ builders, users, responsesK, cycle }), [builders, users, responsesK, cycle]);
  const band = useMemo(() => middleRange(input), [input]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (pricingFilter !== "all" && it.model !== pricingFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.slug} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.oss?.repo || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "lowest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (ea === null ? 1e12 : ea) - (eb === null ? 1e12 : eb);
      });
    } else if (sortBy === "highest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (eb === null ? -1 : eb) - (ea === null ? -1 : ea);
      });
    }
    return sorted;
  }, [cat, pricingFilter, query, sortBy, input]);

  const visible = filtered.slice(0, shownLimit);
  const remaining = Math.max(0, filtered.length - visible.length);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      trackEvent("compare_added", "/", locale, { slug });
      return [...prev, slug];
    });
  };

  const handleSavePreset = async () => {
    if (!account.loggedIn) {
      setPresetMsg(m.signInRequiredPreset);
      startGoogleSignIn(window.location.href);
      return;
    }
    const label = `${builders}b · ${users}u · ${responsesK}k · ${cycle}`;
    const res = await fetch("/api/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ label, builders, users, responsesK, cycle }),
    });
    if (res.ok) {
      setPresetMsg(m.ctaSavedPreset);
      trackEvent("budget_saved", "/", locale, { builders, users, responsesK, cycle });
      window.setTimeout(() => setPresetMsg(null), 2600);
    }
  };

  const badgeClass = (model: NoCodeTool["model"]) => {
    if (model === "commercial") return "ga-badge ga-badge-teal";
    if (model === "freemium") return "ga-badge ga-badge-amber";
    if (model === "oss") return "ga-badge ga-badge-ink";
    return "ga-badge ga-badge-muted";
  };

  const renderRateShort = (it: NoCodeTool) => {
    if (it.model === "oss") return `${it.oss?.license || "OSS"}`;
    if (!it.rate) return m.unitQuote;
    const base = cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate;
    if (it.rate.unit === "dual_seat") {
      const eu = cycle === "annual" ? (it.rate.endUserAnnual ?? 0) : (it.rate.endUserMonthly ?? 0);
      return `${formatMoney(base)} + ${formatMoney(eu)} · ${unitLabel(it.rate.unit, m)}`;
    }
    return `${formatMoney(base)} · ${unitLabel(it.rate.unit, m)}`;
  };

  const renderEst = (it: NoCodeTool) => {
    const est = estimateMonthly(it, input);
    if (est === null) return "—";
    if (est === 0) return m.freeLabel;
    return `${formatMoney(est)}${m.perMoSuffix}`;
  };

  return (
    <main className="ga-main">
      <section className="ga-split-hero">
        <div className="ga-hero-copy">
          <p className="ga-hero-kicker">{fmt(m.badgeCount, { count: items.length })}</p>
          <h1>{m.heroTitle}</h1>
          <p className="ga-hero-sub">{m.heroSubtitle}</p>
          <div className="ga-hero-cta-row">
            <a className="ga-btn ga-btn-teal" href={localizePath("/export", locale)}>
              {m.ctaWorkbook}
            </a>
            <a
              className="ga-btn ga-btn-secondary"
              href={`/api/export/workbook?mode=sample&builders=${builders}&users=${users}&responsesK=${responsesK}&cycle=${cycle}`}
              onClick={() => trackEvent("sample_download", "/", locale)}
            >
              {m.ctaSample}
            </a>
          </div>
        </div>

        <div className="ga-kpi-panel" aria-label={m.calcCardTitle}>
          <span className="ga-kpi-head">{m.calcCardTitle}</span>
          <div className="ga-calc-grid">
            <label className="ga-field">
              <span className="ga-field-label">{m.buildersLabel}</span>
              <input
                className="ga-input ga-mono"
                type="number"
                min={1}
                max={5000}
                value={builders}
                onChange={(e) => setBuilders(Math.max(1, Math.min(5000, Number(e.target.value) || 1)))}
              />
            </label>
            <label className="ga-field">
              <span className="ga-field-label">{m.usersLabel}</span>
              <input
                className="ga-input ga-mono"
                type="number"
                min={0}
                max={100000}
                value={users}
                onChange={(e) => setUsers(Math.max(0, Math.min(100000, Number(e.target.value) || 0)))}
              />
            </label>
            <label className="ga-field">
              <span className="ga-field-label">{m.responsesLabel}</span>
              <input
                className="ga-input ga-mono"
                type="number"
                min={0}
                max={100000}
                value={responsesK}
                onChange={(e) => setResponsesK(Math.max(0, Math.min(100000, Number(e.target.value) || 0)))}
              />
            </label>
            <div className="ga-field">
              <span className="ga-field-label">{m.cycleLabel}</span>
              <div className="ga-seg" role="group" aria-label={m.cycleLabel}>
                <button type="button" className={cycle === "annual" ? "is-active" : undefined} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                <button type="button" className={cycle === "monthly" ? "is-active" : undefined} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
              </div>
            </div>
          </div>
          <div className="ga-est-band">
            <span className="ga-est-label">{m.estLabel} ({fmt(m.estRangeNote, { n: band.sampleCount })})</span>
            <span className="ga-est-value ga-mono">
              {formatMoney(band.low)} – {formatMoney(band.high)}
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--ga-ink-muted)" }}>{m.perMoSuffix}</span>
            </span>
          </div>
          <button type="button" className="ga-btn ga-btn-ink" style={{ width: "100%" }} onClick={handleSavePreset}>
            {presetMsg || m.ctaSavePreset}
          </button>
        </div>
      </section>

      <div className="ga-pills" role="tablist" aria-label="Categories">
        <button
          type="button"
          className={`ga-pill${cat === "all" ? " is-active" : ""}`}
          onClick={() => { setCat("all"); setShownLimit(24); }}
        >
          <span>{m.catAll}</span>
          <span className="ga-pill-cnt">{catCounts.all}</span>
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`ga-pill${cat === c ? " is-active" : ""}`}
            onClick={() => { setCat(c); setShownLimit(24); }}
          >
            <span>{categoryLabel(c, m)}</span>
            <span className="ga-pill-cnt">{catCounts[c]}</span>
          </button>
        ))}
      </div>

      <div className="ga-toolbar">
        <div className="ga-search-wrap">
          <i className="ri-search-line" aria-hidden="true" />
          <input
            className="ga-search"
            type="search"
            value={query}
            placeholder={m.searchPlaceholder}
            aria-label={m.searchPlaceholder}
            onChange={(e) => { setQuery(e.target.value); setShownLimit(24); }}
          />
        </div>
        <div className="ga-toolbar-right">
          <select
            className="ga-select"
            aria-label="Pricing model filter"
            value={pricingFilter}
            onChange={(e) => { setPricingFilter(e.target.value as typeof pricingFilter); setShownLimit(24); }}
          >
            <option value="all">{m.filterAllPricing}</option>
            <option value="commercial">{m.filterVerifiedUsd}</option>
            <option value="freemium">{m.filterFreemium}</option>
            <option value="oss">{m.filterOss}</option>
            <option value="quote">{m.filterQuote}</option>
          </select>
          <select
            className="ga-select"
            aria-label="Sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          >
            <option value="recommended">{m.sortRecommended}</option>
            <option value="lowest">{m.sortLowest}</option>
            <option value="highest">{m.sortHighest}</option>
            <option value="name">{m.sortName}</option>
          </select>
          <div className="ga-view-toggle" role="group" aria-label="View mode">
            <button type="button" className={viewMode === "rows" ? "is-active" : undefined} onClick={() => setViewMode("rows")}>{m.viewRows}</button>
            <button type="button" className={viewMode === "table" ? "is-active" : undefined} onClick={() => setViewMode("table")}>{m.viewTable}</button>
          </div>
        </div>
      </div>

      <p className="ga-count-line">{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</p>

      {filtered.length === 0 ? (
        <div className="ga-panel" style={{ textAlign: "center", padding: "36px 24px" }}>
          <p style={{ margin: "0 0 12px", color: "var(--ga-ink-muted)" }}>{m.noResults}</p>
          <button
            type="button"
            className="ga-btn ga-btn-secondary"
            onClick={() => { setCat("all"); setPricingFilter("all"); setQuery(""); setShownLimit(24); }}
          >
            {m.resetFilters}
          </button>
        </div>
      ) : viewMode === "rows" ? (
        <div className="ga-rows">
          {visible.map((it) => (
            <article key={it.slug} className="ga-row">
              <img
                className="ga-row-thumb"
                src={previewPath(it.slug)}
                alt={`${it.name} preview`}
                loading="lazy"
                width={460}
                height={288}
              />
              <div className="ga-row-info">
                <div className="ga-row-head">
                  <img className="ga-logo" src={logoPath(it.slug)} alt="" width={22} height={22} loading="lazy" />
                  <a className="ga-row-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                  <span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span>
                  <span className="ga-badge ga-badge-muted">{categoryLabel(it.cat, m)}</span>
                </div>
                <p className="ga-row-desc">{it.desc}</p>
                {it.rate && <p className="ga-row-note">{it.rate.note}</p>}
                {it.oss && (
                  <p className="ga-row-note ga-mono">
                    {it.oss.repo} · {it.oss.stars.toLocaleString("en-US")} {m.starsLabel}{it.oss.archived ? " · Archived" : ""}
                  </p>
                )}
              </div>
              <div className="ga-row-price">
                <div className="ga-row-est">{renderEst(it)}</div>
                <div className="ga-row-rate">{renderRateShort(it)}</div>
                <div className="ga-row-actions">
                  <label className="ga-check-label">
                    <input
                      type="checkbox"
                      checked={compareSlugs.includes(it.slug)}
                      onChange={() => toggleCompare(it.slug)}
                    />
                    <span>{m.btnCompare}</span>
                  </label>
                  <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="ga-table-wrap">
          <table className="ga-table">
            <thead>
              <tr>
                <th>{m.colPlatform}</th>
                <th>{m.colCategory}</th>
                <th>{m.colModel}</th>
                <th>{m.colRate}</th>
                <th>{m.colEstMo}</th>
                <th>{m.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((it) => (
                <tr key={it.slug}>
                  <td>
                    <div className="ga-plat-row">
                      <img className="ga-logo" src={logoPath(it.slug)} alt="" width={22} height={22} loading="lazy" />
                      <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ color: "var(--ga-ink)" }}>{it.name}</a>
                    </div>
                  </td>
                  <td>{categoryLabel(it.cat, m)}</td>
                  <td><span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span></td>
                  <td className="ga-mono">{renderRateShort(it)}</td>
                  <td className="ga-mono" style={{ fontWeight: 600 }}>{renderEst(it)}</td>
                  <td>
                    <div className="ga-row-actions">
                      <label className="ga-check-label">
                        <input
                          type="checkbox"
                          checked={compareSlugs.includes(it.slug)}
                          onChange={() => toggleCompare(it.slug)}
                        />
                        <span>{m.btnCompare}</span>
                      </label>
                      <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {remaining > 0 && (
        <div className="ga-load-more">
          <button type="button" className="ga-btn ga-btn-secondary" onClick={() => setShownLimit((n) => n + 24)}>
            {fmt(m.loadMore, { remaining })}
          </button>
        </div>
      )}

      {discovered.length > 0 && (
        <section className="ga-oss-section">
          <div className="ga-section-head">
            <h2>{m.ossSectionTitle}</h2>
            <p>{m.ossSectionSub}</p>
          </div>
          <div className="ga-three-col">
            {discovered.map((repo) => (
              <article key={repo.slug} className="ga-oss-card">
                <div className="ga-oss-top">
                  <strong>{repo.name}</strong>
                  <span className="ga-badge ga-badge-ink">{repo.license}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "var(--ga-ink-muted)", flex: 1 }}>{repo.description}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "var(--ga-ink-muted)" }}>
                  <span className="ga-mono">{repo.stars.toLocaleString("en-US")} {m.starsLabel}</span>
                  <a href={repo.githubUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>{m.openRepo}</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <aside className="ga-disclaimer">
        <strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}
      </aside>

      {compareSlugs.length > 0 && (
        <div className="ga-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          {compareSlugs.length === 2 && (
            <a className="ga-btn ga-btn-teal" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>
              {m.compareBarOpen}
            </a>
          )}
          <button type="button" className="ga-btn ga-btn-secondary" onClick={() => setCompareSlugs([])}>
            {m.compareBarClear}
          </button>
        </div>
      )}
    </main>
  );
}
