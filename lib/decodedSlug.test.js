import { decodedSlug } from "@/lib/decodedSlug";
test('decodedSlug декодирует строку', () => {
    expect(decodedSlug('hello%20world')).toBe('hello world');
});