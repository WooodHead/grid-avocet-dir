import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { unzipSync } from "fflate";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { bySlug, CATEGORIES, estimateMonthly, items, middleRange, pricedItems } from "../src/lib/catalog";
import en from "../src/lib/i18n/en";
import zh from "../src/lib/i18n/zh";
import { buildNoCodeWorkbook } from "../src/lib/workbook";

test("catalog size, uniqueness, and category balance", () => {
  assert.ok(items.length >= 165, `Expected >=165 items, got ${items.length}`);
  assert.equal(new Set(items.map((i) => i.slug)).size, items.length);
  for (const cat of CATEGORIES) {
    assert.ok(items.filter((i) => i.cat === cat).length >= 25, `Category ${cat} too small`);
  }
  assert.ok(pricedItems.length >= 50);
});

test("1:1 local logo and preview parity", () => {
  for (const it of items) {
    assert.ok(fs.existsSync(`public/media/items/logos/${it.slug}.png`), `Missing logo for ${it.slug}`);
    assert.ok(fs.existsSync(`public/media/items/previews/${it.slug}.jpg`), `Missing preview for ${it.slug}`);
  }
});

test("all OSS repositories carry clean SPDX licenses totaling 330,664 stars", () => {
  const oss = items.filter((i) => i.model === "oss");
  assert.equal(oss.length, 19);
  let sum = 0;
  for (const it of oss) {
    assert.ok(it.oss && it.oss.license && it.oss.license !== "NOASSERTION", `Bad SPDX on ${it.slug}`);
    sum += it.oss.stars;
  }
  assert.equal(sum, 330664);
});

test("estimateMonthly handles dual_seat, per_builder, per_user, flat_tier, oss, and quote", () => {
  const inp = { builders: 3, users: 20, responsesK: 10, cycle: "annual" as const };
  assert.equal(estimateMonthly(bySlug.get("retool")!, inp), 130); // 3*10 + 20*5
  assert.equal(estimateMonthly(bySlug.get("ui-bakery")!, inp), 60); // 3*20
  assert.equal(estimateMonthly(bySlug.get("airtable")!, inp), 460); // 23*20
  assert.equal(estimateMonthly(bySlug.get("softr")!, inp), 99);
  assert.equal(estimateMonthly(bySlug.get("appsmith-oss")!, inp), 0);
  assert.equal(estimateMonthly(bySlug.get("outsystems")!, inp), null);
});

test("middleRange computes plausible band", () => {
  const b = middleRange({ builders: 3, users: 20, responsesK: 10, cycle: "annual" });
  assert.ok(b.sampleCount >= 30);
  assert.ok(b.high >= b.low);
});

test("workbook builds valid 5-sheet xlsx bytes for sample and pro", () => {
  for (const mode of ["sample", "pro"] as const) {
    const bytes = buildNoCodeWorkbook({ mode, inputs: { builders: 3, users: 20, responsesK: 10, cycle: "annual" } });
    const files = unzipSync(bytes);
    assert.ok(files["xl/workbook.xml"]);
    assert.ok(files["xl/worksheets/sheet1.xml"]);
    assert.ok(files["xl/worksheets/sheet5.xml"]);
  }
});

test("compare pairs, budget scenarios, and guides integrity", () => {
  assert.equal(COMPARE_PAIRS.length, 30);
  for (const p of COMPARE_PAIRS) {
    assert.ok(bySlug.has(p.a), `Missing compare A: ${p.a}`);
    assert.ok(bySlug.has(p.b), `Missing compare B: ${p.b}`);
  }
  assert.equal(BUDGET_SCENARIOS.length, 24);
  assert.equal(GUIDES.length, 4);
});

test("en and zh locale keys and placeholders match", () => {
  const ek = Object.keys(en).sort();
  const zk = Object.keys(zh).sort();
  assert.deepEqual(zk, ek);
  const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const k of ek) {
    const key = k as keyof typeof en;
    assert.deepEqual(ph(zh[key]), ph(en[key]), `Placeholder mismatch on ${k}`);
  }
});
