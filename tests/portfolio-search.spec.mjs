import { expect, test } from "@playwright/test";

test("first activation opens a working search while app scripts are delayed", async ({
  page,
  isMobile,
}) => {
  const firstScript = Promise.withResolvers();
  const releaseScripts = Promise.withResolvers();
  await page.route(/\/_next\/static\/.*\.js(?:\?|$)/, async (route) => {
    firstScript.resolve();
    await releaseScripts.promise;
    await route.continue();
  });

  try {
    await page.goto("/", { waitUntil: "commit" });
    // A missing or outdated route matcher must fail the test, not test a warm page.
    await firstScript.promise;
    const trigger = page.getByRole("button", { name: "Search portfolio" });
    if (isMobile) await trigger.tap();
    else await trigger.click();

    const dialog = page.getByRole("dialog", { name: "Search portfolio" });
    const input = dialog.getByRole("searchbox");
    await expect(input).toBeFocused();
    await input.fill("cAmPuS");
    await expect(dialog.getByRole("link")).toHaveCount(1);
    const result = dialog.getByRole("link", { name: "CampusFind" });
    await expect(result).toHaveAttribute("href", "#campusfind");
    if (isMobile) await result.tap();
    else await result.click();
    await expect(page).toHaveURL(/#campusfind$/);
    await expect(dialog).toBeHidden();
  } finally {
    releaseScripts.resolve();
    await page.unrouteAll({ behavior: "wait" });
  }
});

test("each project opens its own website and retains its repository", async ({ page }) => {
  await page.goto("/");
  const sites = {
    MeterIQ: "https://meter-iq.vercel.app/",
    MedLens: "https://medlens-ka5bhatjfnrgb5akmhhddv.streamlit.app/",
    CampusFind: "https://yashitarora.github.io/campusfind-showcase/",
    CompliScan: "https://compliscan-app.vercel.app/",
  };
  for (const [title, url] of Object.entries(sites)) {
    const card = page.locator(`article#${title.toLowerCase()}`);
    const website = card.getByRole("link", { name: `Open ${title} website` });
    await expect(website).toHaveAttribute("href", url);
    await expect(card.getByRole("link", { name: /Repository/ })).toBeVisible();
    await website.focus();
    await expect(website).toBeFocused();
    const box = await website.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize().width);
  }
});

test("MeterIQ links its historical results to the benchmark and PR", async ({ page }) => {
  await page.goto("/#meteriq");
  const card = page.locator("article#meteriq");
  const repo = "https://github.com/aarushi2006/MeterIQ";
  const pr = card.getByRole("link", { name: /Benchmark PR/ });
  const report = card.getByRole("link", { name: /Forecasting benchmarks/ });
  await expect(pr).toHaveAttribute("href", `${repo}/pull/10`);
  await expect(report).toHaveAttribute("href", `${repo}/blob/master/ML_BENCHMARKS.md`);
  await pr.focus();
  await page.keyboard.press("Tab");
  await expect(card.getByRole("link", { name: /tests passed/ })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(report).toBeFocused();
  const box = await report.boundingBox();
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize().width);
});
