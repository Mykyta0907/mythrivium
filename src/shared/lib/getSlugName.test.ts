import { getSlugName } from "./getSlugName";


test.each([
  ["cyko", "Cyko"],
  ["cyber-girls", "Cyber Girls"],
  ["", ""],
])("turns %p into %p", (slug, name) => {
  expect(getSlugName(slug)).toBe(name);
});
