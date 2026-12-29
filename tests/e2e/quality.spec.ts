import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { OPEN_THEMES, SECRET_THEME, THEME_IDS } from "../../src/themes/registry";

for (const id of THEME_IDS) {
  test(`${id}: no accessibility problems, also in dialogs and at 320px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    if (id === SECRET_THEME) await page.addInitScript((forms) => localStorage.setItem("kh-forms", forms), OPEN_THEMES.join());
    await page.goto(`/?theme=${id}`);
    await expect(page.locator("html")).toHaveAttribute("data-theme", id);
    await page.locator("#play").scrollIntoViewIfNeeded();
    await expect(page.locator(".playground button").first()).toBeVisible();
    const scan = async () =>
      (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations.map(
        (v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`,
      );
    expect(await scan()).toEqual([]);
    await page.getByRole("button", { name: "Change world" }).click();
    expect(await scan()).toEqual([]);
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 320, height: 640 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

test("Death Note: a bug gets written, then fixed", async ({ page }) => {
  await page.goto("/?theme=note");
  await page.locator("#play").scrollIntoViewIfNeeded();
  await page.getByLabel("Name of the bug").fill("Flaky test");
  await page.getByRole("button", { name: "Write it down" }).click();
  await page.getByRole("button", { name: "Skip ahead" }).click();
  await expect(page.locator(".playground")).toContainText("Flaky test");
  await expect(page.locator(".playground").getByText("fixed", { exact: true })).toHaveCount(2, { timeout: 15_000 });
});

test("Sword Art Online: attacks hurt the boss", async ({ page }) => {
  await page.goto("/?theme=sword");
  await page.locator("#play").scrollIntoViewIfNeeded();
  const attack = page.locator(".playground").getByRole("button", { name: "Attack" });
  const status = page.locator(".playground .toy-status");
  const before = await status.textContent();
  await attack.click();
  await attack.click();
  await expect(status).not.toHaveText(before!);
});

test("One Piece: digging gives clues, also with the arrow keys", async ({ page }) => {
  await page.addInitScript((forms) => localStorage.setItem("kh-forms", forms), OPEN_THEMES.join());
  await page.goto(`/?theme=${SECRET_THEME}`);
  await page.locator("#play").scrollIntoViewIfNeeded();
  const map = page.getByRole("group", { name: "Treasure map" });
  await map.getByRole("button", { name: "Row 3, column 3" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(map.getByRole("button", { name: "Row 3, column 4" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".playground .toy-status")).toContainText(/4 left|You found it/);
});

test("Dragon Ball: holding Space charges the beam", async ({ page }) => {
  await page.goto("/?theme=saiyan");
  await page.locator("#play").scrollIntoViewIfNeeded();
  const charge = page.getByRole("button", { name: "Hold to charge" });
  const status = page.locator(".playground .toy-status");
  await charge.focus();
  const before = await status.textContent();
  await page.keyboard.down("Space");
  await page.waitForTimeout(900);
  await page.keyboard.up("Space");
  await expect(status).not.toHaveText(before!);
});
