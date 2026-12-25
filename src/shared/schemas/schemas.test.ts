import { contactRequestSchema, formSchema } from "./schemas";


const valid = { email: "visitor@example.com", message: "Hello", checkBox: true };

test("accepts a complete form", () => {
  expect(formSchema.safeParse(valid).success).toBe(true);
});

test.each([
  ["email", "visitor"],
  ["message", "    hey    "],
  ["checkBox", false],
])("rejects a bad %s", (field, value) => {
  const result = formSchema.safeParse({ ...valid, [field]: value });

  expect(result.error?.issues.map((issue) => issue.path[0])).toEqual([field]);
});

test("the request schema does not ask for the checkbox", () => {
  expect(contactRequestSchema.safeParse({ email: valid.email, message: valid.message }).success).toBe(true);
});
