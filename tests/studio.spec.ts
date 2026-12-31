import { expect, test } from "@playwright/test";

test("the studio renders a real orbit and follows the two projects", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const stage = page.locator(".stage");
  const canvas = page.locator("#studio");
  await expect(stage).toHaveAttribute("data-state", "ready", {
    timeout: 30000,
  });
  await expect(canvas).toBeVisible();
  expect(
    await canvas.evaluate((el: HTMLCanvasElement) =>
      Boolean(el.getContext("webgl2")),
    ),
  ).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const before = await canvas.screenshot();
  await canvas.press("ArrowRight");
  await expect
    .poll(async () => before.equals(await canvas.screenshot()))
    .toBe(false);
  await canvas.press("Home");
  await expect(page.locator(".orbit, .chapters, .story .showcase")).toHaveCount(
    0,
  );
  for (const [name, selector] of [
    ["Basta Mabango", "#basta h3"],
    ["Sellowav", "#sellowav h3"],
    ["Studio", "#intro h1"],
  ]) {
    await canvas.press("Enter");
    await expect(stage).toHaveAttribute("data-chapter", name);
    await expect(page.locator(selector)).toBeInViewport();
    await expect(canvas).toBeInViewport();
  }
  expect(errors).toEqual([]);
});
test("the portfolio still shows work without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type === "webgl2" ? null : get.call(this, type, ...args);
      },
    });
  });
  await page.goto("/");
  await expect(page.locator(".stage")).toHaveAttribute(
    "data-state",
    "fallback",
    { timeout: 30000 },
  );
  const image = page.locator(".stage .poster");
  await image.evaluate((el: HTMLImageElement) => el.decode());
  await page
    .locator("#sellowav")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect(image).toHaveAttribute("src", /sellowav-clean/);
  await expect(
    page.getByRole("link", { name: "Try Sellowav" }),
  ).toBeInViewport();
});
