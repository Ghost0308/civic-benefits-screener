import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const axeSource = fs.readFileSync(
  path.resolve(process.cwd(), "node_modules", "axe-core", "axe.min.js"),
  "utf8",
);
const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:4310";
const shotDir = path.resolve("qa-artifacts/screenshots");

const viewports = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

const pageRoutes = [
  { name: "landing", path: "/" },
  { name: "screener", path: "/screener" },
  { name: "compare", path: "/compare" },
  { name: "methodology", path: "/methodology" },
  { name: "missing", path: "/this-page-does-not-exist" },
];

const failures = [];

function log(...args) {
  console.log("[qa]", ...args);
}

function fail(message) {
  failures.push(message);
  log("FAIL", message);
}

async function auditPage(page, context) {
  const externalHosts = new Set();
  const consoleErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    consoleErrors.push(String(error));
  });
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.origin === "null") return;
    if (url.protocol === "data:" || url.protocol === "blob:") return;
    const isLocal =
      url.hostname.startsWith("localhost") || url.hostname.startsWith("127.0.0.1");
    if (isLocal) return;
    externalHosts.add(`${url.protocol}//${url.host}`);
  });

  await page.goto(new URL(context.path, baseUrl).toString(), {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });
  await page.waitForLoadState("load");
  await page.waitForTimeout(700);

  await page.addScriptTag({ content: axeSource });
  const audit = await page.evaluate(async () => {
    const axe = window.axe;
    if (!axe) {
      throw new Error("axe did not load");
    }
    const run = await axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    });
    return {
      violations: run.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          failureSummary: node.failureSummary,
        })),
      })),
      passed: run.passes.length,
    };
  });

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
  }));

  const overflow = metrics.scrollWidth > metrics.clientWidth + 1;

  const serious = audit.violations.filter(
    (violation) =>
      violation.impact === "serious" || violation.impact === "critical",
  );
  for (const violation of serious) {
    fail(
      `${context.name} [${context.viewport}]: axe ${violation.id} (${violation.impact}) -> ${JSON.stringify(violation.nodes).slice(0, 400)}`,
    );
  }
  const realConsoleErrors = consoleErrors.filter(
    (error) => !error.toLowerCase().includes("404"),
  );
  if (realConsoleErrors.length > 0) {
    fail(`${context.name} [${context.viewport}]: console errors -> ${realConsoleErrors.slice(0, 3).join(" | ")}`);
  }
  if (externalHosts.size > 0) {
    fail(`${context.name} [${context.viewport}]: unexpected network hosts -> ${[...externalHosts].join(", ")}`);
  }
  if (overflow) {
    fail(`${context.name} [${context.viewport}]: horizontal overflow (scrollWidth ${metrics.scrollWidth} > clientWidth ${metrics.clientWidth})`);
  }

  await page.screenshot({
    path: path.join(shotDir, `adhikar-${context.name}-${context.viewport}.png`),
    fullPage: true,
  });

  return { axePassCount: audit.passed, axeViolationCount: audit.violations.length };
}

async function fillScreener(page) {
  await page.goto(new URL("/screener", baseUrl).toString(), {
    waitUntil: "domcontentloaded",
  });
  await page.waitForLoadState("load");
  await page.waitForTimeout(700);

  await page.getByLabel(/Your age/).fill("34");
  await page.getByRole("group", { name: /Gender/ }).getByText("Female").click();
  await page
    .getByRole("group", { name: /Where does your household live/ })
    .getByText("Rural area")
    .click();
  await page.getByLabel(/Social category/).selectOption("sc");
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(700);

  await page.getByLabel(/Annual household income/).fill("1,80,000");
  await page
    .getByRole("group", { name: /BPL, priority, or Antyodaya/ })
    .getByText("Yes", { exact: true })
    .click();
  await page
    .getByRole("group", { name: /pay income tax/i })
    .getByText("No", { exact: true })
    .click();
  await page
    .getByRole("group", { name: /girl child under 10/i })
    .getByText("No", { exact: true })
    .click();
  await page.getByRole("button", { name: /Continue/ }).click();
  await page.waitForTimeout(700);

  await page.getByLabel(/Main occupation/).selectOption("farmer");
  await page
    .getByRole("group", { name: /cultivable agricultural land/i })
    .getByText("Yes", { exact: true })
    .click();
  await page
    .getByRole("group", { name: /already have an LPG connection/i })
    .getByText("No", { exact: true })
    .click();
  await page
    .getByRole("group", { name: /savings bank or post office account/i })
    .getByText("Yes", { exact: true })
    .click();
  await page
    .getByRole("group", { name: /studying after Class 10/i })
    .getByText("No", { exact: true })
    .click();
  await page.getByRole("button", { name: /See my assessment/ }).click();
  await page.waitForLoadState("networkidle");

  const heading = await page
    .getByRole("heading", { level: 1 })
    .textContent({ timeout: 10000 });
  if (!heading?.includes("Your eligibility assessment")) {
    fail(`screener flow: unexpected heading -> ${heading}`);
  }
  const storage = await page.evaluate(() => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    cookie: document.cookie,
  }));
  if (
    storage.local.length > 0 ||
    storage.session.length > 0 ||
    storage.cookie
  ) {
    fail("screener flow: answers leaked into browser storage");
  }
}

async function run() {
  fs.mkdirSync(shotDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ??
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  for (const route of pageRoutes) {
    for (const viewport of viewports) {
      const result = await auditPage(page, {
        path: route.path,
        name: route.name,
        viewport: viewport.name,
      });
      log(
        `checked ${route.name}-${viewport.name}: ${result.axePassCount} axe passes, ${result.axeViolationCount} violating groups`,
      );
    }
  }

  for (const viewport of viewports) {
    const result = await auditPage(page, {
      path: "/screener",
      name: "screener-flow",
      viewport: viewport.name,
    });
    log(`checked screener-flow-${viewport.name}: ${result.axePassCount} axe passes`);
    await fillScreener(page);
    log(`flow completed on ${viewport.name}`);
  }

  await browser.close();

  if (failures.length > 0) {
    console.log("[qa] failures:");
    for (const failure of failures) console.log(" -", failure);
    process.exit(1);
  }

  console.log("[qa] responsive + accessibility scan passed");
}

run().catch((error) => {
  console.error("[qa] scan crashed:", error);
  process.exit(1);
});
