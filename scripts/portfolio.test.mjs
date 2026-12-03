import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import test from "node:test";
import { load } from "cheerio";
import sharp from "sharp";
import { evaluateScenario } from "../src/lib/alder-bend-scenario.ts";

const build = "dist";
const base = "https://eric-portfolio-five.vercel.app";
const pages = new Map();
const walkthroughStages = ["prospecting", "crm", "marketing", "operations", "projects", "automation", "financial"];

function readPages(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) readPages(file);
    if (entry.isFile() && file.endsWith(".html")) {
      const pathname = "/" + relative(build, file).split(sep).join("/").replace(/(^|\/)index\.html$/, "");
      pages.set(pathname, load(readFileSync(file, "utf8")));
    }
  }
}
readPages(build);

test("every internal link, fragment, image and responsive source resolves", () => {
  for (const [pathname, $] of pages) {
    const ids = $("[id]").map((_, el) => $(el).attr("id")).get();
    assert.equal(new Set(ids).size, ids.length, "Duplicate ID on " + pathname);
    function verify(href) {
      const url = new URL(href, base + pathname);
      if (url.origin !== base) return;
      const path = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
      const target = pages.get(path);
      const file = join(build, path);
      assert.ok(target || (existsSync(file) && statSync(file).isFile()), pathname + " links to " + href);
      if (target && url.hash) {
        const anchor = decodeURIComponent(url.hash.slice(1));
        assert.ok(target("[id]").toArray().some((el) => target(el).attr("id") === anchor), pathname + " links to missing " + href);
      }
    }
    $("a[href], link[rel=stylesheet], link[rel=preload]").each((_, el) => verify($(el).attr("href")));
    $("img").each((_, el) => {
      const img = $(el);
      for (const attr of ["src", "alt", "width", "height"]) assert.ok(img.attr(attr) !== undefined, pathname + " image missing " + attr);
      verify(img.attr("src"));
      for (const source of (img.attr("srcset") || "").split(",").filter(Boolean)) verify(source.trim().split(/\s+/)[0]);
    });
  }
});

test("indexable pages have one primary heading, a canonical, metadata and a matching sitemap entry", () => {
  const xml = load(readFileSync(join(build, "sitemap-0.xml"), "utf8"), { xmlMode: true });
  const locs = new Set(xml("loc").map((_, el) => xml(el).text()).get());
  const titles = new Set();
  for (const [pathname, $] of pages) {
    if ($('meta[http-equiv="refresh" i]').length || $('meta[name=robots]').attr("content")?.includes("noindex")) continue;
    const url = base + pathname;
    assert.equal($("h1").length, 1, pathname);
    assert.equal($("link[rel=canonical]").attr("href"), url);
    assert.equal($('meta[property="og:url"]').attr("content"), url);
    assert.ok($('meta[name=description]').attr("content").trim());
    const data = JSON.parse($('script[type="application/ld+json"]').text());
    assert.ok(data["@graph"].some((entity) => entity["@type"] === "Person"));
    assert.ok(locs.delete(url), "Missing from sitemap: " + url);
    const title = $("title").text();
    assert.ok(title && !titles.has(title), "Missing or duplicate title: " + title);
    titles.add(title);
  }
  assert.equal(locs.size, 0, "Sitemap contains a redirect or unlisted route");
});

test("homepage preserves commercial positioning and the four distinct performance measures", () => {
  const $ = pages.get("/");
  assert.equal($("h1").text(), "I grow businesses through relationships, strategy, and technology.");
  assert.deepEqual($("#growth-results li").toArray().map(el => $(el).find("strong, span").map((_, part) => $(part).text()).get()), [
    ["$2M", "Closed in 60 days", "Kansas Electric"],
    ["$100M+", "Presented opportunities", "Kansas Electric, 2025"],
    ["$200M+", "Forward pipeline", "24-month outlook"],
    ["~$4M", "Annual scale", "Vale Field Services"],
  ]);
  assert.equal($("main > section").eq(1).attr("id"), "growth-results");
  assert.deepEqual($('nav[aria-label="Main navigation"] a').map((_, el) => $(el).text()).get(), [
    "Home", "Commercial Experience", "Technology & AI", "Case Studies", "Resume", "About", "Contact",
  ]);
  for (const route of ["/work/kansas-electric", "/resume"]) {
    const text = pages.get(route)("main").text();
    assert.match(text, /from hours to minutes/i);
    assert.doesNotMatch(text, /20 hours|10\s*[-–]\s*15 minutes|50\s*[-–]\s*60%/i);
  }
});

test("all seven Console modules are discoverable and publish their workflow and evidence in HTML", () => {
  const hub = pages.get("/abs-tooling")("#modules");
  const ids = ["crm", "prospecting", "marketing", "financial", "projects", "operations", "automation"];
  const proofUrls = new Set();
  for (const id of ids) {
    const path = "/abs-tooling/" + id;
    assert.equal(hub.find("#" + id).length, 1, "Missing module anchor: " + id);
    assert.ok(hub.find(`a[href="${path}"]`).length, "Missing module link: " + path);
    const $ = pages.get(path);
    assert.ok($, "Missing built page: " + path);
    assert.ok($("main h1").text().trim() && $("#workflow").text().trim(), "Missing module content: " + path);
    assert.ok($('main img[src][alt]:not([alt=""])').length, "Missing module visual: " + path);
    assert.ok($('main a[href="/abs-tooling#modules"]').length, "Missing return link: " + path);
    const proof = $("main a.module-proof");
    assert.equal(proof.length, 1, "Expected a proof link on " + path);
    const href = proof.attr("href");
    assert.match(href || "", /^(?:https:\/\/|\/(?!\/)).+/, "Missing proof destination: " + path);
    proofUrls.add(href);
  }
  assert.equal(proofUrls.size, ids.length, "Each module needs its own example");
});

test("the account walkthrough connects seven modules to the job’s closeout contribution", () => {
  const path = "/abs-tooling/account-walkthrough";
  const $ = pages.get(path);
  assert.ok($, "Missing account walkthrough");
  assert.ok(pages.get("/abs-tooling")(`#customer-journey a[href="${path}"]`).length);
  for (const id of walkthroughStages) {
    const modulePath = "/abs-tooling/" + id;
    assert.ok($(`#${id} a[href="${modulePath}"]`).length, "Missing module link for " + id);
    assert.ok(pages.get(modulePath)(`main a[href="${path}#${id}"]`).length, "Missing return link for " + id);
  }

  const table = $("main table").filter((_, el) => $(el).text().includes("At closeout"));
  assert.equal(table.length, 1);
  const headings = table.find("tr").first().children().map((_, el) => $(el).text().trim()).get();
  assert.ok(headings.includes("At award"));
  const closeout = headings.indexOf("At closeout");
  assert.ok(closeout >= 0);
  function closeoutValue(label) {
    const row = table.find("tr").filter((_, el) => $(el).children().first().text().trim() === label);
    assert.equal(row.length, 1, "Missing closeout row for " + label);
    return Number(row.children().eq(closeout).text().replace(/[$,%\s]/g, ""));
  }
  const revenue = closeoutValue("Installation revenue");
  const costs = closeoutValue("Total job costs");
  assert.deepEqual([revenue, costs], [140000, 115500]);
  const contribution = closeoutValue("Job contribution");
  assert.equal(contribution, revenue - costs);
  assert.equal(closeoutValue("Contribution margin"), contribution / revenue * 100);
});

test("each Alder Bend stage shows its own captioned Console screenshot", async () => {
  const $ = pages.get("/abs-tooling/account-walkthrough");
  const sources = new Set();
  for (const id of walkthroughStages) {
    const figure = $(`section#${id} figure.stage-screen`);
    assert.equal(figure.length, 1, "Expected one screenshot figure for " + id);
    const img = figure.find("img");
    assert.equal(img.length, 1, "Missing screenshot for " + id);
    const alt = img.attr("alt")?.trim();
    const caption = figure.find("figcaption").text().trim();
    assert.ok(alt && caption, "Missing screenshot description or caption for " + id);
    assert.notEqual(caption, alt, "The caption repeats the image description for " + id);

    const src = img.attr("src");
    assert.match(src || "", /^\/(?!\/)/, "Screenshot must be local for " + id);
    const file = decodeURIComponent(new URL(src, base).pathname);
    assert.ok(!sources.has(file), "Repeated screenshot for " + id);
    sources.add(file);
    const { format, width, height } = await sharp(join(build, file)).metadata();
    assert.ok(["png", "webp", "jpeg", "heif", "avif"].includes(format), "Expected a raster screenshot for " + id);
    const declaredRatio = Number(img.attr("width")) / Number(img.attr("height"));
    assert.ok(Math.abs(declaredRatio / (width / height) - 1) < 0.01, "Screenshot dimensions distort " + id);
  }
});

test("the Alder Bend tour connects its seven stops to distinct decisions and screenshot details", () => {
  const $ = pages.get("/abs-tooling/account-walkthrough");
  const tour = $("account-tour");
  assert.equal(tour.length, 1, "Missing account tour");
  const stops = tour.find("section.chapter");
  assert.deepEqual(stops.map((_, el) => $(el).attr("id")).get(), walkthroughStages);
  for (const control of ["prev", "next"]) {
    const button = tour.find(`button[data-tour-${control}]`);
    assert.ok(button.length, "Missing tour button: " + control);
    assert.ok(button.attr("aria-label") || button.text().trim(), "Tour button needs an accessible name: " + control);
  }
  assert.ok(tour.find('[data-tour-status]').is('[role="status"], [aria-live="polite"], output'), "Tour progress must be announced");

  const decisions = new Set();
  for (const el of stops) {
    const stop = $(el);
    const id = stop.attr("id");
    assert.ok($(`nav a[href="#${id}"]`).length, "Missing direct navigation to " + id);
    assert.equal(stop.closest("[hidden]").length, 0, "Stage unavailable before the tour script runs: " + id);
    const figure = stop.find("figure.stage-screen");
    const callout = figure.find(".decision-callout");
    assert.equal(callout.length, 1, "Expected one decision callout for " + id);
    const heading = callout.find("h3").text().trim();
    assert.ok(heading && callout.find("p").text().trim(), "Missing decision or explanation for " + id);
    assert.ok(!decisions.has(heading), "Repeated decision: " + heading);
    decisions.add(heading);
    const target = callout.attr("id") || callout.find("h3").attr("id");
    assert.ok(target && figure.find(`a[href="#${target}"]`).length, "Screenshot must link to its own decision for " + id);
    const src = figure.find("img").attr("src");
    assert.ok(figure.find(`a[href="${src}"]`).length, "Full-size screenshot missing for " + id);
  }
});

test("each tour stop offers an account decision and three outcome measures", () => {
  const $ = pages.get("/abs-tooling/account-walkthrough");
  for (const id of walkthroughStages) {
    const stage = $("account-tour").find("section#" + id);
    const options = stage.find("fieldset[data-scenario-options]");
    assert.equal(options.length, 1, "Missing decision at " + id);
    const radios = options.find('input[type="radio"]');
    assert.deepEqual(radios.map((_, el) => $(el).attr("value")).get().sort(), ["alternate", "reference"]);
    const labels = new Set();
    for (const radio of radios.toArray()) {
      const input = $(radio);
      assert.equal(input.attr("name"), "choice-" + id);
      const label = input.closest("label").length
        ? input.closest("label")
        : options.find("label").filter((_, el) => input.attr("id") && $(el).attr("for") === input.attr("id"));
      const text = label.text().trim();
      assert.ok(text && !labels.has(text), "Missing or repeated choice label at " + id);
      labels.add(text);
    }
    const results = stage.find("[data-scenario-results]");
    assert.equal(results.length, 1, "Missing outcome summary at " + id);
    for (const measure of ["relationship", "schedule", "contribution"]) {
      assert.equal(results.find(`[data-outcome="${measure}"]`).length, 1, `Missing ${measure} at ${id}`);
    }
  }
});

const referenceChoices = Object.freeze(Object.fromEntries(walkthroughStages.map(id => [id, "reference"])));

test("the unplayed estimate and the fully played reference closeout match the job records", () => {
  const estimate = evaluateScenario({});
  assert.equal(estimate.answered, 0);
  assert.equal(estimate.complete, false);
  assert.deepEqual([estimate.revenue, estimate.cost, estimate.contribution], [140000, 112000, 28000]);

  const closed = evaluateScenario(referenceChoices);
  assert.equal(closed.answered, 7);
  assert.equal(closed.complete, true);
  assert.deepEqual([closed.revenue, closed.cost, closed.contribution, closed.marginPercent, closed.delayHours],
    [140000, 115500, 24500, 17.5, 0]);
});

test("revising the shutdown plan changes the cost of a late panel and recovers restart time", () => {
  const latePanel = { ...referenceChoices, automation: "alternate" };
  const delayed = evaluateScenario(latePanel);
  assert.equal(delayed.delayHours, 4);
  assert.equal(delayed.cost, 116700);
  assert.equal(delayed.contribution, 23300);

  const recovered = evaluateScenario({ ...latePanel, projects: "alternate" });
  assert.equal(recovered.delayHours, 0);
  assert.equal(recovered.cost, 118300);
  assert.equal(recovered.contribution, 21700);

  const rehearsal = evaluateScenario({ ...latePanel, marketing: "alternate" });
  assert.equal(rehearsal.cost, delayed.cost + 900);
  assert.equal(rehearsal.delayHours, 2);
  assert.deepEqual(evaluateScenario({ ...latePanel, automation: "reference" }), evaluateScenario(referenceChoices));
});

test("the closeout credit reduces contribution without changing job costs or the restart", () => {
  const closed = evaluateScenario(referenceChoices);
  const credit = evaluateScenario({ ...referenceChoices, financial: "alternate" });
  assert.equal(credit.revenue, closed.revenue - 1500);
  assert.equal(credit.contribution, closed.contribution - 1500);
  assert.equal(credit.cost, closed.cost);
  assert.equal(credit.delayHours, closed.delayHours);

  const partial = evaluateScenario({ financial: "alternate" });
  assert.equal(partial.answered, 1);
  assert.equal(partial.complete, false);
});

test("the first introduction and site walk carry into the closeout relationship", () => {
  const reference = evaluateScenario(referenceChoices);
  for (const stage of ["prospecting", "crm"]) {
    const revised = evaluateScenario({ ...referenceChoices, [stage]: "alternate" });
    assert.notEqual(revised.relationshipDetail, reference.relationshipDetail);
    assert.equal(revised.contribution, reference.contribution);
    assert.equal(revised.delayHours, reference.delayHours);
  }
});

test("every complete route produces a reconciled job ledger and the choices can change all three outcomes", () => {
  let routes = [{}];
  for (const id of walkthroughStages) {
    routes = routes.flatMap(route => ["reference", "alternate"].map(choice => ({ ...route, [id]: choice })));
  }
  const relationships = new Set();
  const restartDelays = new Set();
  const contributions = new Set();
  for (const choices of routes) {
    const result = evaluateScenario(choices);
    assert.ok(result.complete && result.answered === 7);
    assert.equal(result.contribution, result.revenue - result.cost);
    assert.equal(result.ledger.reduce((sum, row) => sum + row.amount, 0), result.contribution);
    assert.ok(Math.abs(result.marginPercent - result.contribution / result.revenue * 100) <= 0.051);
    relationships.add(result.relationship);
    restartDelays.add(result.delayHours);
    contributions.add(result.contribution);
  }
  assert.ok(relationships.size > 1 && restartDelays.size > 1 && contributions.size > 1);
});

test("the enterprise AI collection and resume links keep their evidence and status", () => {
  const home = pages.get("/");
  const aiLinks = home("#enterprise-ai ol a").map((_, el) => home(el).attr("href")).get();
  assert.deepEqual(aiLinks, [
    "/technical-projects/runewright", "/technical-projects/parallax", "/technical-projects/asterline", "/technical-projects/nightglass", "/abs-tooling",
  ]);
  for (const path of aiLinks.slice(0, 4)) {
    const $ = pages.get(path);
    assert.match($("header").text(), /In Development/);
    assert.ok($("#evidence-heading").length);
  }
  const resume = pages.get("/resume");
  const file = join(build, decodeURIComponent(resume("a[download]").attr("href")));
  const expected = readFileSync(file);
  assert.ok(expected.subarray(0, 5).equals(Buffer.from("%PDF-")));
  const resumeFiles = readdirSync(build).filter((name) => name.endsWith(".pdf"));
  assert.ok(resumeFiles.includes("Eric Martin 2026 Resume - Technical Solutions & Systems Lead.pdf"));
  assert.ok(resumeFiles.includes("Eric Martin 2026 Resume - Technical Solutions %26 Systems Lead.pdf"));
  assert.equal(resumeFiles.length, 12);
  for (const name of resumeFiles) assert.ok(readFileSync(join(build, name)).equals(expected), "Outdated resume: " + name);
});
