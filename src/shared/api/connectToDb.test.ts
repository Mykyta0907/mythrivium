/**
 * @jest-environment node
 */
const env = process.env as Record<string, string | undefined>;
const original = { ...process.env };

const load = () => {
  let connectToDatabase!: () => Promise<unknown>;
  let MongoClient!: jest.Mock;

  jest.isolateModules(() => {
    MongoClient = jest.requireMock("mongodb").MongoClient;
    MongoClient.mockReset().mockImplementation(() => ({ connect: () => Promise.resolve("client") }));
    connectToDatabase = require("./connectToDb").default;
  });

  return { connectToDatabase, MongoClient };
};

beforeEach(() => {
  env.MONGODB_URI = "mongodb://test";
  delete global._mongoClientPromise;
});

afterAll(() => {
  process.env = original;
});

test("fails fast without a connection string", () => {
  delete env.MONGODB_URI;

  expect(load).toThrow("Add your mongo url to .env");
});

test("connects with the configured string", async () => {
  env.NODE_ENV = "production";
  const { connectToDatabase, MongoClient } = load();

  await expect(connectToDatabase()).resolves.toBe("client");
  expect(MongoClient).toHaveBeenCalledWith("mongodb://test", {});
  expect(global._mongoClientPromise).toBeUndefined();
});

test("reuses one connection across reloads in development", () => {
  env.NODE_ENV = "development";
  const first = load();
  const cached = global._mongoClientPromise;
  const second = load();

  expect(first.MongoClient).toHaveBeenCalledTimes(1);
  expect(second.MongoClient).not.toHaveBeenCalled();
  expect(global._mongoClientPromise).toBe(cached);
});
