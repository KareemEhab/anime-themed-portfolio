import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const worlds = {
  titan: "Attack on Titan",
  note: "Death Note",
  gate: "Steins;Gate",
  sword: "Sword Art Online",
  ninja: "Naruto",
  saiyan: "Dragon Ball",
  element: "Avatar: The Last Airbender",
} as const;
const ALL_FORMS = "titan,note,gate,sword,ninja,saiyan";
const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme);

async function pick(page: Page, name: string) {
  await page.getByRole("button", { name: "Change world" }).click();
  await page.getByRole("dialog").getByRole("button", { name }).click();
}

for (const [id, name] of [...Object.entries(worlds), ["pirate", "One Piece"]] as const) {
  test(`${name}: loads by link, fits the screen and has no errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
    if (id === "pirate") await page.addInitScript((forms) => localStorage.setItem("kh-forms", forms), ALL_FORMS);
    await page.goto(`/?theme=${id}`);
    expect(await theme(page)).toBe(id);
    await expect(page.locator(`.scene-stage[data-scene="${id}"] [data-depth]`).first()).toBeAttached();
    await page.locator("#play").scrollIntoViewIfNeeded();
    await expect(page.locator(".playground button").first()).toBeVisible();
    await page.getByRole("button", { name: /Photo of Kareem/ }).click();
    await expect(page.locator(".portrait")).toHaveAttribute("data-changed", "true");
    // The background answers, then settles down again.
    await expect(page.locator(".scene-stage")).toHaveAttribute("data-surge", "");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator(".scene-stage")).not.toHaveAttribute("data-surge", "", { timeout: 8000 });
    await expect(page.locator(".surge")).toHaveCount(0);
    expect(problems).toEqual([]);
  });
}

test("a world picked after opening a link survives a reload", async ({ page }) => {
  await page.goto("/?theme=note");
  await pick(page, "Naruto");
  await expect.poll(() => theme(page)).toBe("ninja");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#ff9a33");
  await page.reload();
  expect(await theme(page)).toBe("ninja");
});

test("the photo turns back, starts fresh in a new world, and the picker counts the forms", async ({ page }) => {
  await page.goto("/");
  const photo = page.getByRole("button", { name: /Photo of Kareem/ });
  await photo.click();
  await expect(page.locator(".portrait")).toHaveAttribute("data-changed", "true");
  await photo.click();
  await expect(page.locator(".portrait")).not.toHaveAttribute("data-changed", "true");
  await photo.click();
  await pick(page, "Dragon Ball");
  await expect.poll(() => theme(page)).toBe("saiyan");
  await expect(photo).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".fx-transition")).toBeHidden();
  await page.getByRole("button", { name: "Change world" }).click();
  await expect(page.getByRole("dialog").getByText("Forms found: 1 of 6.")).toBeVisible();
  await expect(page.locator(".world-form")).toHaveCount(1);
});

test("finding the last form opens the finale, and the picker can reopen it", async ({ page }) => {
  await page.addInitScript(() => localStorage.getItem("kh-forms") ?? localStorage.setItem("kh-forms", "titan,note,gate,sword,ninja"));
  await page.goto("/?theme=saiyan");
  await expect(page.getByRole("button", { name: /companion\. / })).toBeVisible();
  await page.getByRole("button", { name: /Photo of Kareem/ }).click();
  const finale = page.getByRole("dialog", { name: "Forms you found" });
  await expect(finale.getByRole("button", { name: /^Go to the/ })).toHaveCount(6, { timeout: 15_000 });
  await page.keyboard.press("Escape");
  await expect(finale).toBeHidden();
  await page.getByRole("button", { name: "Change world" }).click();
  await page.getByRole("button", { name: "See them together" }).click();
  await expect(finale).toBeVisible();
  const problems = (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze()).violations.map((v) => v.id);
  expect(problems).toEqual([]);
  await finale.getByRole("button", { name: "Go to the Naruto world" }).click();
  await expect.poll(() => theme(page)).toBe("ninja");
});

test("the hidden world stays locked until six forms are found", async ({ page }) => {
  await page.goto("/?theme=pirate");
  expect(await theme(page)).toBe("titan");
  await page.getByRole("button", { name: "Change world" }).click();
  await expect(page.getByText("The hidden world is locked")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("button", { name: "One Piece" })).toHaveCount(0);
});

test("the finale leads to the hidden world, and it stays open", async ({ page }) => {
  await page.addInitScript(() => localStorage.getItem("kh-forms") ?? localStorage.setItem("kh-forms", "titan,note,gate,sword,ninja"));
  await page.goto("/?theme=saiyan");
  await page.getByRole("button", { name: /Photo of Kareem/ }).click();
  await page.getByRole("button", { name: "Set sail" }).click();
  await expect.poll(() => theme(page)).toBe("pirate");
  await expect(page.locator(".fx-transition")).toBeHidden();
  await page.reload();
  expect(await theme(page)).toBe("pirate");
  // Finding the hidden world's form doesn't play the finale again.
  await page.getByRole("button", { name: /Photo of Kareem/ }).click();
  await page.waitForTimeout(3500);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("changes through every world and remembers the last one", async ({ page }) => {
  await page.goto("/");
  expect(await theme(page)).toBe("titan");
  for (const [id, name] of Object.entries(worlds).slice(1)) {
    const start = Date.now();
    await pick(page, name);
    await expect.poll(() => theme(page)).toBe(id);
    await expect(page.locator(".fx-transition")).toBeHidden();
    expect(Date.now() - start).toBeLessThan(6000);
  }
  await page.reload();
  expect(await theme(page)).toBe("element");
});

test("project dialog opens, closes with Escape and returns focus", async ({ page }) => {
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Details of LendLoop" });
  await opener.click();
  await expect(page.getByRole("dialog", { name: "LendLoop" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Read the code" })).toHaveAttribute("href", /lendloop/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(opener).toBeFocused();
});

test("contact form explains mistakes, then sends", async ({ page }) => {
  let sent = 0;
  await page.route("**/api/contact", (route) => {
    sent += 1;
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name")).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeFocused();
  expect(sent).toBe(0);
  await page.getByLabel("Your name").fill("Mai");
  await page.getByLabel("Your email").fill("mai@example.com");
  await page.getByLabel("Subject").fill("Hello there");
  await page.getByLabel("Message", { exact: true }).fill("I have a project for you.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Your message was sent")).toBeVisible();
  expect(sent).toBe(1);
});

test("companion can be thrown, comes home, and can be hidden", async ({ page }) => {
  await page.goto("/?theme=ninja");
  const buddy = page.getByRole("button", { name: /companion\. / });
  await expect(buddy).toBeVisible();
  await page.waitForTimeout(800);
  const box = (await buddy.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 60, y - 120, { steps: 4 });
  await page.mouse.move(x + 200, y - 320, { steps: 4 });
  const held = (await buddy.boundingBox())!;
  expect(held.y).toBeLessThan(box.y - 150);
  await page.mouse.up();
  await expect
    .poll(async () => Math.abs((await buddy.boundingBox())!.y - box.y), { timeout: 12_000 })
    .toBeLessThan(30);
  await page.getByRole("button", { name: "Companion character" }).click();
  await expect(buddy).toHaveCount(0);
});

test("reduced motion still changes worlds", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await pick(page, "Naruto");
  await expect.poll(() => theme(page)).toBe("ninja");
  await page.getByRole("button", { name: /Photo of Kareem/ }).click();
  await expect(page.locator(".portrait")).toHaveAttribute("data-changed", "true");
  await expect(page.locator(".surge")).toHaveCount(0);
  await context.close();
});

test("content and metadata are there without JavaScript", async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Kareem\s+Hamouda/);
  await expect(page.getByText("Link Development").first()).toBeVisible();
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data.mainEntity.name).toBe("Kareem Hamouda");
  await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await context.close();
  for (const path of ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/Kareem-Hamouda-CV.pdf"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("both secrets are hinted at, under the photo and under the game", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Forms found: 0 of 6. Transform me in any six worlds and a hidden one opens.")).toBeVisible();
  await expect(page.getByText("Games played: 0 of 6. Play any six and someone new will join you.")).toBeVisible();
  await expect(page.getByRole("button", { name: /Switch to/ })).toHaveCount(0);
});

test("playing the sixth game brings in the second characters, and the visitor can switch", async ({ page }) => {
  await page.addInitScript(() => localStorage.getItem("kh-games") ?? localStorage.setItem("kh-games", "titan,gate,sword,ninja,saiyan"));
  await page.goto("/?theme=note");
  await expect(page.getByRole("button", { name: /^Blot, the companion/ })).toBeAttached();
  await page.locator("#play").scrollIntoViewIfNeeded();
  const bug = page.getByPlaceholder("Login loops forever");
  await bug.fill("Flaky test");
  await bug.press("Enter");
  await expect(page.getByRole("button", { name: /^Inspector Vale, the companion/ })).toBeAttached({ timeout: 15000 });
  await page.reload();
  await expect(page.getByRole("button", { name: /^Inspector Vale, the companion/ })).toBeAttached();
  await page.locator(".dock").getByRole("button", { name: "Switch to Blot" }).click();
  await expect(page.getByRole("button", { name: /^Blot, the companion/ })).toBeAttached();
  await expect(page.locator(".dock").getByRole("button", { name: "Switch to Inspector Vale" })).toBeVisible();
});

for (const id of ["titan", "note", "gate", "sword", "ninja", "saiyan", "element", "pirate"]) {
  test(`${id}: the main character transforms with the photo and back`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("kh-forms", "titan,note,gate,sword,ninja,saiyan"));
    await page.goto(`/?theme=${id}`);
    await expect(page.locator('.buddy-root[data-cast="first"]')).toHaveAttribute("data-ready", "");
    const photo = page.getByRole("button", { name: /Photo of Kareem/ });
    await photo.click();
    await expect(page.locator('.buddy-root[data-cast="form"]')).toHaveAttribute("data-ready", "");
    await photo.click();
    await expect(page.locator('.buddy-root[data-cast="first"]')).toHaveAttribute("data-ready", "");
  });

  test(`${id}: the second character loads, uses its ability and doesn't repeat a line`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.addInitScript(() => {
      const six = "titan,note,gate,sword,ninja,saiyan";
      localStorage.setItem("kh-games", six);
      localStorage.setItem("kh-forms", six);
      localStorage.setItem("kh-cast", "on");
    });
    await page.goto(`/?theme=${id}`);
    const buddy = page.locator('.buddy-root[data-cast="second"]');
    await expect(buddy).toHaveAttribute("data-ready", "");
    let last = "";
    for (let i = 0; i < 2; i += 1) {
      await buddy.evaluate((element: HTMLElement) => element.click());
      await expect(buddy).toHaveAttribute("data-pose", "skill");
      const line = (await page.locator(".buddy-bubble").innerText()).trim();
      expect(line).not.toBe("");
      expect(line).not.toBe(last);
      last = line;
      await expect(buddy).not.toHaveAttribute("data-pose", "skill", { timeout: 8000 });
    }
    expect(errors).toEqual([]);
  });
}
