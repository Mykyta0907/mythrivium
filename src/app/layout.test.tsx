/**
 * @jest-environment node
 */
import type { ReactNode } from "react";
import RootLayout, { metadata, viewport } from "./layout";


jest.mock("@vercel/speed-insights/next", () => ({ SpeedInsights: () => null }));
jest.mock("next/navigation", () => ({ usePathname: () => "/" }));

const { renderToStaticMarkup }: { renderToStaticMarkup: (node: ReactNode) => string } = require("react-dom/server");

test("layout wraps the page with header, main and footer in English", () => {
  const html = renderToStaticMarkup(<RootLayout><p>Page body</p></RootLayout>);

  expect(html).toContain("<html lang=\"en\"");
  expect(html).toMatch(/<header.*<main><p>Page body<\/p><\/main>.*<footer/s);
});

test("site metadata and viewport are declared", () => {
  expect(metadata.title).toBe("Mythrivium");
  expect(viewport).toContain("width=device-width");
});
