import { test, expect } from "@playwright/test";

test("the illustrated guide filters, resets and copies an agent prompt", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/resources");
  await page.getByRole("link", { name: /19 GitHub/ }).click();
  await expect(page).toHaveURL(/resources\/ai-design-taste$/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("meta[property='og:url']")).toHaveAttribute(
    "content",
    "https://drvelu.com/resources/ai-design-taste",
  );
  await expect(page.locator('a[href*="facebook.com"]')).toHaveCount(0);
  await expect(page.locator(".repoIcon")).toHaveCount(19);
  await expect(page.locator(".repoGroup li")).toHaveCount(19);
  await expect(page.locator(".alternate")).toHaveCount(7);
  await page.getByRole("button", { name: "Motion", exact: true }).click();
  await expect(page.locator(".repoGroup")).toHaveCount(1);
  await page.getByRole("searchbox").fill("tegaki");
  await expect(page.locator(".repoGroup li")).toHaveCount(1);
  await page.getByRole("searchbox").fill("three.js");
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(page.locator(".repoGroup li")).toHaveCount(19);
  await page.getByRole("button", { name: "Copy agent prompt" }).click();
  await expect(page.getByText("Prompt copied")).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("at most three");
  expect(text.match(/https:\/\/github.com\//g)).toHaveLength(19);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("the same monitor switches sides and stays clickable", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await expect(page.locator(".ribbon canvas")).toHaveCount(2, {
    timeout: 30000,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".ribbon canvas")).toHaveCount(0);
  const stage = page.locator(".stage");
  const x = async () => Math.round((await stage.boundingBox()).x);
  const start = await x();
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(stage).toHaveAttribute("data-chapter", "Basta Mabango");
  if (isMobile) expect(await x()).toBe(0);
  else await expect.poll(x).toBeLessThan(start / 2);
  const screen = page.locator("#studio");
  await screen.click();
  await expect(stage).toHaveAttribute("data-chapter", "Sellowav");
  await expect.poll(x).toBe(start);
  await screen.click();
  await expect(stage).toHaveAttribute("data-chapter", "Studio");
});

test("public pages have their own metadata and one heading", async ({
  page,
  request,
}) => {
  const urls = [
    "/",
    "/about",
    "/projects",
    "/resources",
    "/resources/ai-design-taste",
  ];
  const base = "https://drvelu.com";
  const titles = new Set<string>();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(urls.length);
  expect(sitemap).not.toContain("/projects/apps");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    base + "/sitemap.xml",
  );
  for (const path of urls) {
    const url = base + path;
    expect(sitemap).toContain("<loc>" + url + "</loc>");
    await page.goto(path);
    const title = await page.title();
    titles.add(title);
    await expect(page.locator("h1")).toHaveCount(1);
    const canonical = await page
      .locator("link[rel=canonical]")
      .getAttribute("href");
    const og = await page
      .locator('meta[property="og:url"]')
      .getAttribute("content");
    expect(new URL(canonical).href).toBe(url);
    expect(new URL(og).href).toBe(url);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      title,
    );
    const data = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    );
    expect(data.url).toEqual(url);
    if (path === "/projects")
      await expect(page.locator(".showcase")).toHaveCount(2);
  }
  expect(titles.size).toEqual(urls.length);
});
