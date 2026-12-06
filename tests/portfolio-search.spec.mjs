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
