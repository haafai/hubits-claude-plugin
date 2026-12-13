import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const plugin = path.join(root, "hubits-finance");
const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const tools = readJson(path.join(root, "tools", "connector-tools.json"));
const known = new Set([...tools.reads, ...tools.writes]);
const writes = new Set(tools.writes);

/** Every skills/<name>/SKILL.md: { name, file, text, frontmatter }. Frontmatter is single-line `key: value`. */
export function skills() {
  const dir = path.join(plugin, "skills");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => {
    const file = path.join(dir, d.name, "SKILL.md");
    const text = fs.readFileSync(file, "utf8");
    const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
    assert.ok(m, `${file}: no frontmatter`);
    const frontmatter = Object.fromEntries(m[1].split(/\r?\n/).filter(Boolean).map((l) => {
      const i = l.indexOf(":");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }));
    return { name: d.name, file, text, frontmatter };
  });
}
export function skill(name) {
  const s = skills().find((x) => x.name === name);
  assert.ok(s, `skill ${name} is missing`);
  return s;
}
/** Backticked gateway tool names in a skill and its references/. */
export function toolNames(s) {
  let text = s.text;
  const refs = path.join(path.dirname(s.file), "references");
  if (fs.existsSync(refs)) for (const f of fs.readdirSync(refs)) text += "\n" + fs.readFileSync(path.join(refs, f), "utf8");
  return [...text.matchAll(/`((?:sales|inventory|expenses|finance|catalog)_[a-z_]+)`/g)].map((m) => m[1]);
}

test("marketplace lists hubits-finance with a relative source", () => {
  const m = readJson(path.join(root, ".claude-plugin", "marketplace.json"));
  assert.ok(m.name);
  assert.ok(m.owner?.name);
  assert.equal(m.plugins[0].name, "hubits-finance");
  assert.equal(m.plugins[0].source, "./hubits-finance");
});

test("manifest name is permanent and valid", () => {
  const p = readJson(path.join(plugin, ".claude-plugin", "plugin.json"));
  assert.equal(p.name, "hubits-finance");
  assert.match(p.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.equal(p.displayName, "Hubits Finance");
  assert.match(p.version, /^\d+\.\d+\.\d+$/);
  assert.ok(p.description);
  assert.ok(p.author?.name);
  assert.ok(p.license);
});

test("mcp server is the fixed gateway url with no secrets", () => {
  const file = path.join(plugin, ".mcp.json");
  assert.deepEqual(readJson(file), { mcpServers: { hubits: { type: "http", url: "https://mcp.hubits.io/mcp" } } });
  assert.doesNotMatch(fs.readFileSync(file, "utf8"), /key|token|secret|user_config/i);
});

test("every skill has valid frontmatter", () => {
  for (const s of skills()) {
    assert.equal(s.frontmatter.name, s.name, `${s.file}: name must equal the folder name`);
    assert.ok(s.name.length <= 64, `${s.file}: name over 64`);
    assert.ok(s.frontmatter.description, `${s.file}: no description`);
    assert.ok(s.frontmatter.description.length <= 1024, `${s.file}: description over 1024`);
    assert.ok(s.text.split(/\r?\n/).length < 500, `${s.file}: 500 lines or more`);
    assert.ok(Buffer.byteLength(s.text) < 256 * 1024, `${s.file}: 256 KiB or more`);
  }
});

test("skills only name tools the gateway serves", () => {
  for (const s of skills()) for (const t of toolNames(s)) assert.ok(known.has(t), `${s.file}: names \`${t}\`, which the gateway does not serve`);
});

test("write tools appear only in skills that ask first", () => {
  for (const s of skills()) {
    if (toolNames(s).some((t) => writes.has(t))) assert.ok(s.text.includes("wait for the user's yes"), `${s.file}: names a write tool but never says to wait for the user's yes`);
  }
});

test("no forbidden top-level folders", () => {
  for (const d of ["bin", "agents", "hooks"]) assert.ok(!fs.existsSync(path.join(plugin, d)), `hubits-finance/${d} must not exist`);
});

test("sales-overview covers truncation", () => {
  const s = skill("sales-overview");
  for (const w of ["truncated", "limit"]) assert.ok(s.text.includes(w), `sales-overview must mention ${w}`);
  const names = toolNames(s);
  for (const t of ["sales_get_sales_summary", "sales_get_sales_by_product", "sales_get_daily_cash_up", "sales_get_outlet_performance"]) assert.ok(names.includes(t), `sales-overview must name ${t}`);
});

test("items-and-prices handles read-only grants", () => {
  const s = skill("items-and-prices");
  for (const w of ["Allow Claude to make changes", "wait for the user's yes"]) assert.ok(s.text.includes(w), `items-and-prices must say: ${w}`);
  const names = toolNames(s);
  for (const t of ["catalog_list_items", "catalog_set_list_price", "catalog_set_item_enabled"]) assert.ok(names.includes(t), `items-and-prices must name ${t}`);
});

test("drafts are drafts", () => {
  const want = {
    stock: ["inventory_list_low_stock", "inventory_get_stock_levels", "inventory_create_adjustment_draft", "inventory_create_transfer_draft"],
    "purchasing-and-bills": ["expenses_list_bills", "expenses_list_purchase_orders", "expenses_create_bill_draft"],
  };
  for (const [name, tools] of Object.entries(want)) {
    const s = skill(name);
    for (const w of ["draft", "wait for the user's yes", "Allow Claude to make changes"]) assert.ok(s.text.includes(w), `${name} must say: ${w}`);
    const names = toolNames(s);
    for (const t of tools) assert.ok(names.includes(t), `${name} must name ${t}`);
  }
});

test("finance is role-gated and read-only", () => {
  const s = skill("financial-statements");
  for (const w of ["Owner or accountant", "truncated"]) assert.ok(s.text.includes(w), `financial-statements must say: ${w}`);
  const names = toolNames(s);
  for (const t of ["finance_run_pl", "finance_run_bs", "finance_run_cash_flow", "finance_run_tb", "finance_run_aging", "finance_query_ledger"]) assert.ok(names.includes(t), `financial-statements must name ${t}`);
  for (const t of names) assert.ok(!(t.startsWith("finance_") && writes.has(t)), `financial-statements must not name the finance write ${t}`);
});

// Final review fixes (2026-12-13)
test("every list-reading skill says what to do when a list is cut short", () => {
  for (const n of ["sales-overview", "stock", "purchasing-and-bills", "financial-statements"]) {
    assert.ok(skill(n).text.includes("## When a list is cut short"), `${n} needs a "When a list is cut short" section`);
  }
  const bills = skill("purchasing-and-bills");
  assert.ok(!bills.text.includes("Lead with the total"), "purchasing-and-bills must not total one page of bills");
  assert.ok(bills.text.includes("of M bills") && toolNames(bills).includes("expenses_get_supplier_summary"), "bills must read the footer and use the supplier summary for totals");
  const stock = skill("stock");
  assert.ok(stock.text.includes("200") && stock.text.includes("totalCount"), "stock must name the 200-row cap and totalCount");
  const fin = skill("financial-statements");
  assert.ok(/`finance_get_bank_transactions`[^\n]*50/.test(fin.text), "financial-statements must say bank lines stop at 50");
});

test("bill drafts are pre-tax and never fudged to match paper", () => {
  const s = skill("purchasing-and-bills");
  for (const w of ["pre-tax", "Never change a unit cost to make the total match"]) assert.ok(s.text.includes(w), `purchasing-and-bills must say: ${w}`);
});

test("the standard price cannot be changed and no list is created unasked", () => {
  const s = skill("items-and-prices");
  for (const w of ["standard price", "Do not create a price list unless the user asks for one"]) assert.ok(s.text.includes(w), `items-and-prices must say: ${w}`);
  assert.ok(!fs.readFileSync(path.join(plugin, "README.md"), "utf8").includes("change list prices"), "README must not promise changing list prices");
});

test("every connector write tool is covered by a skill that asks first", () => {
  const covered = new Set();
  for (const s of skills()) if (s.text.includes("wait for the user's yes")) for (const t of toolNames(s)) covered.add(t);
  for (const t of tools.writes) assert.ok(covered.has(t), `no skill covers the write tool ${t}`);
});

test("the README's Claude Code install lines work", () => {
  const r = fs.readFileSync(path.join(plugin, "README.md"), "utf8");
  assert.ok(r.includes("/plugin marketplace add haafai/hubits-claude-plugin") && r.includes("/plugin install hubits-finance@hubits"), "README needs the two-step install");
  assert.ok(!r.includes("--marketplace"), "claude plugin install has no --marketplace option");
});

test("financial-statements triggers for anyone who asks", () => {
  const d = skill("financial-statements").frontmatter.description;
  assert.ok(d.startsWith("Use when anyone asks"), "the skill must load for a cashier too, so it can explain the role gate");
});

// Directory listing (2026-12-13)
test("README works as the public documentation page", () => {
  const r = fs.readFileSync(path.join(plugin, "README.md"), "utf8");
  for (const w of ["support@hubits.io", "## Who can see what", "## Getting your organisation switched on", "## Privacy"]) assert.ok(r.includes(w), `README must include: ${w}`);
});

test("LISTING.md fits the directory limits", () => {
  const l = fs.readFileSync(path.join(root, "LISTING.md"), "utf8");
  const field = (h) => { const m = new RegExp(`## ${h}\\r?\\n\\r?\\n([\\s\\S]*?)(?=\\r?\\n## |$)`).exec(l); assert.ok(m, `LISTING.md needs ## ${h}`); return m[1].trim(); };
  assert.ok(field("Name").length <= 100);
  assert.ok(field("One-liner").length <= 200, "one-liner over 200");
  assert.ok(field("Description").length <= 2000, "description over 2000");
  const cats = field("Categories").split(/\r?\n/).filter((x) => x.startsWith("- "));
  assert.ok(cats.length >= 1 && cats.length <= 5, "1 to 5 categories");
});

test("version is at least 0.2.0 for the listing", () => {
  const [maj, min] = readJson(path.join(plugin, ".claude-plugin", "plugin.json")).version.split(".").map(Number);
  assert.ok(maj > 0 || min >= 2, "listing versions start at 0.2.0");
});

test("the listing icon is a square PNG of 512 to 2048 px under 2 MB, named in the manifest", () => {
  const p = readJson(path.join(plugin, ".claude-plugin", "plugin.json"));
  assert.equal(p.icon, "./.claude-plugin/icon.png");
  const file = path.join(plugin, ".claude-plugin", "icon.png");
  const buf = fs.readFileSync(file);
  assert.equal(buf.subarray(1, 4).toString("ascii"), "PNG", "icon must be a PNG");
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  assert.equal(w, h, "icon must be square");
  assert.ok(w >= 512 && w <= 2048, `icon is ${w}px; must be 512 to 2048`);
  assert.ok(buf.length < 2 * 1024 * 1024, "icon must be under 2 MB");
});

test("the manifest names the privacy policy", () => {
  assert.equal(readJson(path.join(plugin, ".claude-plugin", "plugin.json")).privacyPolicyUrl, "https://hubits.io/terms#privacy");
});
