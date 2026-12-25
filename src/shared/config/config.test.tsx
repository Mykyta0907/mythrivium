import { gallerySlugs, icons, logoIcon, logoMark, navLinks } from "./constants";
import { ogImage } from "./metadata";


test("navigation points at the public routes", () => {
  expect(navLinks.map((link) => link.href)).toEqual(["/services", "/nft", "/jobs", "/about", "/contacts"]);
});

test("gallery slugs are unique", () => {
  expect(new Set(gallerySlugs).size).toBe(gallerySlugs.length);
});

test("brand images come from the studio Cloudinary account", () => {
  [logoMark, logoIcon, ogImage].forEach((url) => {
    expect(url).toMatch(/^https:\/\/res\.cloudinary\.com\/dvcngotdn\//);
  });
  expect(icons.length).toBeGreaterThan(0);
});
