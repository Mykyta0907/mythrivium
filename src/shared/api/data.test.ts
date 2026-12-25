/**
 * @jest-environment node
 */
import connectToDatabase from "./connectToDb";
import { getGalleryItem, getHomeData, getJobsData, getNftData, getServicesData } from "./data";


jest.mock("./connectToDb", () => jest.fn());

const toArray = jest.fn();
const find = jest.fn(() => ({ toArray }));
const findOne = jest.fn();
const collection = jest.fn(() => ({ find, findOne }));
const db = jest.fn(() => ({ collection }));

beforeEach(() => {
  jest.clearAllMocks();
  process.env.MONGODB_DB = "test-db";
  (connectToDatabase as jest.Mock).mockResolvedValue({ db });
});

describe.each([
  ["home", getHomeData],
  ["nft", getNftData],
  ["jobs", getJobsData],
  ["services", getServicesData],
])("%s data", (name, load) => {
  test("returns plain documents from its collection", async () => {
    toArray.mockResolvedValue([{ _id: { toJSON: () => "1" } }]);

    await expect(load()).resolves.toEqual([{ _id: "1" }]);
    expect(db).toHaveBeenCalledWith("test-db");
    expect(collection).toHaveBeenCalledWith(name);
  });

  test("returns null for an empty collection", async () => {
    toArray.mockResolvedValue([]);

    await expect(load()).resolves.toBeNull();
  });
});

test("looks a gallery item up by slug", async () => {
  findOne.mockResolvedValue({ _id: { toJSON: () => "1" }, name: "Cyko" });

  await expect(getGalleryItem("cyko")).resolves.toEqual({ _id: "1", name: "Cyko" });
  expect(collection).toHaveBeenCalledWith("gallery");
  expect(findOne).toHaveBeenCalledWith({ slug: "cyko" });
});

test("returns null for an unknown slug", async () => {
  findOne.mockResolvedValue(null);

  await expect(getGalleryItem("missing")).resolves.toBeNull();
});

test("requires a database name", async () => {
  delete process.env.MONGODB_DB;

  await expect(getHomeData()).rejects.toThrow("MONGODB_DB environment variable is not set");
});
