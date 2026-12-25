/**
 * @jest-environment node
 */
import { v2 } from "cloudinary";


jest.mock("cloudinary", () => ({ v2: { config: jest.fn() } }));

test("configures cloudinary from the environment", () => {
  process.env.CLOUDINARY_CLOUDINARY_NAME = "cloud";
  process.env.CLOUDINARY_API_KEY = "key";
  process.env.CLOUDINARY_API_SECRET = "secret";

  const client = require("./cloudinary").default;

  expect(client).toBe(v2);
  expect(v2.config).toHaveBeenCalledWith({ cloud_name: "cloud", api_key: "key", api_secret: "secret" });
});
