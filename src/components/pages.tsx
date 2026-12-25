import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES, items } from "../lib/catalog";
import { PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function PricingView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout } = useAccount();
  const [err, setErr] = useState<string | null>(null);

  const buy = async (plan: "pro" | "featured") => {
    setErr(null);
    trackEvent("checkout_started", "/pricing", locale, { plan });
    const res = await startCheckout(plan);
    if (!res.ok) setErr(res.error || m.buyCheckoutErr);
  };

  return (
    <main className="ga-main">
      <div className="ga-sub-head">
        <h1>{m.pricingTitle}</h1>
        <p>{m.pricingSub}</p>
      </div>
      {err && <p style={{ color: "#b91c1c", fontWeight: 600 }}>{err}</p>}
      <div className="ga-two-col">
        <div className="ga-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 23 }}>{m.proTitle}</h2>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="ga-mono" style={{ fontSize: 38, fontWeight: 700 }}>{m.proPrice}</span>
            <span style={{ color: "var(--ga-ink-muted)" }}>{m.proPeriod}</span>
          </div>
          <p style={{ margin: 0, color: "var(--ga-ink-muted)" }}>{m.proDesc}</p>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>{m.proF1}</li>
            <li>{m.proF2}</li>
            <li>{m.proF3}</li>
            <li>{m.proF4}</li>
          </ul>
          <div style={{ marginTop: "auto", paddingTop: 10 }}>
            {account.active ? (
              <a className="ga-btn ga-btn-teal" href="/api/export/workbook?mode=pro">{m.proOwned}</a>
            ) : (
              <button type="button" className="ga-btn ga-btn-teal" onClick={() => void buy("pro")}>{m.proCta}</button>
            )}
          </div>
        </div>

        <div className="ga-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 23 }}>{m.featTitle}</h2>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="ga-mono" style={{ fontSize: 38, fontWeight: 700 }}>{m.featPrice}</span>
            <span style={{ color: "var(--ga-ink-muted)" }}>{m.featPeriod}</span>
          </div>
          <p style={{ margin: 0, color: "var(--ga-ink-muted)" }}>{m.featDesc}</p>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>{m.featF1}</li>
            <li>{m.featF2}</li>
            <li>{m.featF3}</li>
            <li>{m.featF4}</li>
          </ul>
          <div style={{ marginTop: "auto", paddingTop: 10 }}>
            <a className="ga-btn ga-btn-ink" href={localizePath("/submit", locale)}>{m.featCta}</a>
          </div>
        </div>
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function ExportView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout, startGoogleSignIn } = useAccount();
  const [err, setErr] = useState<string | null>(null);

  const buyPro = async () => {
    setErr(null);
    trackEvent("checkout_started", "/export", locale, { plan: "pro" });
    const res = await startCheckout("pro");
    if (!res.ok) setErr(res.error || m.buyCheckoutErr);
  };

  return (
    <main className="ga-main">
      <div className="ga-panel" style={{ maxWidth: 680 }}>
        <h1 style={{ fontSize: 32, marginBottom: 10 }}>{m.exportTitle}</h1>
        <p style={{ margin: "0 0 18px", color: "var(--ga-ink-muted)" }}>{m.exportSub}</p>
        {err && <p style={{ color: "#b91c1c", fontWeight: 600 }}>{err}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
          <a
            className="ga-btn ga-btn-secondary"
            href="/api/export/workbook?mode=sample&builders=3&users=20&responsesK=10&cycle=annual"
            onClick={() => trackEvent("sample_download", "/export", locale)}
          >
            {m.exportSampleBtn}
          </a>
          {account.active ? (
            <a
              className="ga-btn ga-btn-teal"
              href="/api/export/workbook?mode=pro&builders=3&users=20&responsesK=10&cycle=annual"
              onClick={() => trackEvent("pro_download", "/export", locale)}
            >
              {m.exportProBtn}
            </a>
          ) : (
            <button type="button" className="ga-btn ga-btn-teal" onClick={() => void buyPro()}>{m.exportBuyBtn}</button>
          )}
        </div>
        {!account.loggedIn && (
          <div style={{ fontSize: 13.5, color: "var(--ga-ink-muted)", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span>{m.exportSignInHint}</span>
            <button type="button" className="ga-btn ga-btn-secondary" onClick={() => startGoogleSignIn(window.location.href)}>
              {m.accountSignIn}
            </button>
          </div>
        )}
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function SubmitView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { startCheckout } = useAccount();
  const [toolName, setToolName] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("nocode-app-builders");
  const [pricingModel, setPricingModel] = useState<"commercial" | "freemium" | "oss" | "quote">("commercial");
  const [startingPrice, setStartingPrice] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [tier, setTier] = useState<"free" | "featured">("free");
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ toolName, website, category, pricingModel, startingPrice, contactEmail, summary, tier }),
    });
    const raw = await res.json().catch(() => null);
    const d = raw as { ok?: boolean; id?: string } | null;
    if (!res.ok || !d?.id) {
      setStatusMsg({ ok: false, text: m.submitErr });
      return;
    }
    trackEvent("submission_created", "/submit", locale, { tier });
    if (tier === "featured") {
      const ck = await startCheckout("featured", d.id);
      if (!ck.ok) {
        setStatusMsg({ ok: true, text: fmt(m.submitOk, { id: d.id }) });
      }
      return;
    }
    setStatusMsg({ ok: true, text: fmt(m.submitOk, { id: d.id }) });
    setToolName(""); setWebsite(""); setSummary(""); setStartingPrice("");
  };

  return (
    <main className="ga-main">
      <div className="ga-sub-head">
        <h1>{m.submitTitle}</h1>
        <p>{m.submitSub}</p>
      </div>
      <div className="ga-panel">
        <form className="ga-form" onSubmit={(e) => void onSubmit(e)}>
          <label className="ga-field">
            <span className="ga-field-label">{m.submitName}</span>
            <input className="ga-input" required value={toolName} onChange={(e) => setToolName(e.target.value)} />
          </label>
          <label className="ga-field">
            <span className="ga-field-label">{m.submitWebsite}</span>
            <input className="ga-input" type="url" required placeholder="https://example.com" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
          <div className="ga-calc-grid">
            <label className="ga-field">
              <span className="ga-field-label">{m.submitCategory}</span>
              <select className="ga-select" value={category} onChange={(e) => setCategory(e.target.value as typeof category)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(c, m)}</option>)}
              </select>
            </label>
            <label className="ga-field">
              <span className="ga-field-label">{m.submitModel}</span>
              <select className="ga-select" value={pricingModel} onChange={(e) => setPricingModel(e.target.value as typeof pricingModel)}>
                <option value="commercial">{m.modelCommercial}</option>
                <option value="freemium">{m.modelFreemium}</option>
                <option value="oss">{m.modelOss}</option>
                <option value="quote">{m.modelQuote}</option>
              </select>
            </label>
          </div>
          <div className="ga-calc-grid">
            <label className="ga-field">
              <span className="ga-field-label">{m.submitStarting}</span>
              <input className="ga-input" placeholder="$20/seat/mo" value={startingPrice} onChange={(e) => setStartingPrice(e.target.value)} />
            </label>
            <label className="ga-field">
              <span className="ga-field-label">{m.submitEmail}</span>
              <input className="ga-input" type="email" required value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
            </label>
          </div>
          <label className="ga-field">
            <span className="ga-field-label">{m.submitSummary}</span>
            <textarea className="ga-textarea" required minLength={10} value={summary} onChange={(e) => setSummary(e.target.value)} />
          </label>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label className="ga-check-label"><input type="radio" checked={tier === "free"} onChange={() => setTier("free")} /> {m.submitTierFree}</label>
            <label className="ga-check-label"><input type="radio" checked={tier === "featured"} onChange={() => setTier("featured")} /> {m.submitTierFeat}</label>
          </div>
          {statusMsg && (
            <p style={{ margin: 0, fontWeight: 600, color: statusMsg.ok ? "var(--ga-teal)" : "#b91c1c" }}>{statusMsg.text}</p>
          )}
          <div><button type="submit" className="ga-btn ga-btn-teal">{m.submitBtn}</button></div>
        </form>
      </div>
      <aside className="ga-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

interface PresetRow {
  id: string;
  label: string;
  builders: number;
  users: number;
  responsesK: number;
  cycle: string;
  createdAt: string;
}

export function AccountView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startGoogleSignIn, signOut } = useAccount();
  const [presets, setPresets] = useState<PresetRow[]>([]);

  useEffect(() => {
    if (!account.loggedIn) return;
    fetch("/api/presets", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { presets?: PresetRow[] } | null;
        if (d?.presets) setPresets(d.presets);
      })
      .catch(() => {});
  }, [account.loggedIn]);

  return (
    <main className="ga-main">
      <div className="ga-sub-head">
        <h1>{m.accountTitle}</h1>
        <p>{m.accountSub}</p>
      </div>
      <div className="ga-panel" style={{ maxWidth: 680 }}>
        {!account.loggedIn ? (
          <button type="button" className="ga-btn ga-btn-teal" onClick={() => startGoogleSignIn(window.location.href)}>
            {m.accountSignIn}
          </button>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p style={{ margin: 0 }}><strong>{m.accountSignedInAs}:</strong> {account.email}</p>
            <p style={{ margin: 0 }}><strong>{m.accountPlan}:</strong> {account.active ? m.proTitle : m.freeLabel}</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {account.active && (
                <a className="ga-btn ga-btn-teal" href="/api/export/workbook?mode=pro">{m.exportProBtn}</a>
              )}
              <button type="button" className="ga-btn ga-btn-secondary" onClick={() => void signOut()}>{m.accountSignOut}</button>
            </div>
            <div style={{ paddingTop: 12, borderTop: "1px solid var(--ga-border)" }}>
              <h2 style={{ fontSize: 18, marginBottom: 8 }}>{m.accountPresets}</h2>
              {presets.length === 0 ? (
                <p style={{ margin: 0, color: "var(--ga-ink-muted)" }}>{m.accountNoPresets}</p>
              ) : (
                <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
                  {presets.map((p) => (
                    <li key={p.id}><span className="ga-mono">{p.label}</span></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
      <p style={{ marginTop: 18 }}><a href={localizePath("/", locale)}>← {m.backHome}</a></p>
    </main>
  );
}

export function InfoPageView(props: { kind: "privacy" | "terms" | "refund" | "media-credits"; locale: SiteLocale; m: Messages }) {
  const { kind, locale, m } = props;
  const title =
    kind === "privacy" ? m.footerPrivacy :
    kind === "terms" ? m.footerTerms :
    kind === "refund" ? m.footerRefund :
    m.creditsTitle;
  const body =
    kind === "privacy" ? m.privacyBody :
    kind === "terms" ? m.termsBody :
    kind === "refund" ? m.refundBody :
    m.creditsSub;

  return (
    <main className="ga-main">
      <div className="ga-panel" style={{ maxWidth: 800 }}>
        <h1 style={{ fontSize: 30, marginBottom: 12 }}>{title}</h1>
        <p style={{ lineHeight: 1.7, color: "var(--ga-ink-muted)", marginBottom: kind === "media-credits" ? 18 : 0 }}>{body}</p>
        {kind === "media-credits" && (
          <p style={{ fontSize: 13.5, color: "var(--ga-ink-muted)" }}>
            Total local media assets: <strong className="ga-mono">{items.length}</strong> logos and <strong className="ga-mono">{items.length}</strong> previews fetched directly from vendor domains or GitHub repositories.
          </p>
        )}
      </div>
      <p style={{ marginTop: 18 }}><a href={localizePath("/", locale)}>← {m.backHome}</a></p>
    </main>
  );
}
