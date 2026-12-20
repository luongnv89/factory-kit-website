import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import NotFound from "../src/pages/404.astro";

const createContainer = () =>
  AstroContainer.create({
    astroConfig: { site: "https://luongnv.com", base: "/factory-kit-website/" },
  });

describe("404 page", () => {
  it("renders inside the base layout with the smoke meta tag", async () => {
    const container = await createContainer();
    const html = await container.renderToString(NotFound);

    expect(html).toContain('<meta name="factory-kit-smoke" content="landing"');
    expect(html).toContain('<html lang="en">');
  });

  it("renders a not-found heading and a home link", async () => {
    const container = await createContainer();
    const html = await container.renderToString(NotFound);

    expect(html).toMatch(/<h1[^>]*>Page not found<\/h1>/);
    expect(html).toMatch(
      /<a[^>]*href="\/"[^>]*>\s*Back to the home page\s*<\/a>/,
    );
  });

  it("builds the home link from import.meta.env.BASE_URL", () => {
    const source = readFileSync(
      resolve(process.cwd(), "src/pages/404.astro"),
      "utf8",
    );

    expect(source).toContain("import.meta.env.BASE_URL");
    expect(source).not.toMatch(/href="\//);
  });

  it("keeps the copy free of em dashes, exclamation marks and emoji", async () => {
    const container = await createContainer();
    const html = await container.renderToString(NotFound);

    expect(html).not.toContain("—");
    expect(html).not.toContain("!");
    expect(html).not.toMatch(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
    expect(html).not.toContain("\u{FE0F}");
  });
});
