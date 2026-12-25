import { render, screen } from "@testing-library/react";
import { notFound } from "next/navigation";
import { getGalleryItem, getHomeData, getJobsData, getNftData, getServicesData } from "@/shared/api/data";
import About from "./(pages)/about/page";
import LoadingAbout from "./(pages)/about/loading";
import Contacts from "./(pages)/contacts/page";
import LoadingContacts from "./(pages)/contacts/loading";
import Home from "./(pages)/page";
import JobSlug, { generateMetadata } from "./(pages)/jobs/[slug]/page";
import LoadingSlug from "./(pages)/jobs/[slug]/loading";
import Jobs from "./(pages)/jobs/page";
import LoadingJobs from "./(pages)/jobs/loading";
import Nft from "./(pages)/nft/page";
import LoadingNft from "./(pages)/nft/loading";
import Services from "./(pages)/services/page";


jest.mock("@/shared/api/data", () => ({
  getGalleryItem: jest.fn(),
  getHomeData: jest.fn(),
  getJobsData: jest.fn(),
  getNftData: jest.fn(),
  getServicesData: jest.fn(),
}));
jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => {
    throw new Error("NOT_FOUND");
  }),
}));

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
const item = { _id: "1", name: "Cyber Girls", image: "/c.png", collectionDescription: "Neon", images: [] };
const job = { _id: "1", id: "1", name: "Cyko", description: "Masks", image: "/j.png", reference: "cyko", styleKey: "a" };

beforeEach(() => jest.clearAllMocks());

test.each([
  ["home", Home, () => jest.mocked(getHomeData).mockResolvedValue([{ _id: "1", image: "/h.png" }]), "NFT collections, made end to end."],
  ["jobs", Jobs, () => jest.mocked(getJobsData).mockResolvedValue([job]), "Work"],
  ["nft", Nft, () => jest.mocked(getNftData).mockResolvedValue([item]), "NFT collection"],
  ["services", Services, () => jest.mocked(getServicesData).mockResolvedValue([]), "Services"],
])("%s page renders its data", async (_, Page, arrange, heading) => {
  arrange();

  render(await Page());

  expect(screen.getByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
});

test.each([
  ["home", Home, getHomeData],
  ["jobs", Jobs, getJobsData],
  ["nft", Nft, getNftData],
  ["services", Services, getServicesData],
])("%s page is not found without data", async (_, Page, load) => {
  jest.mocked(load).mockResolvedValue(null);

  await expect(Page()).rejects.toThrow("NOT_FOUND");
  expect(notFound).toHaveBeenCalled();
});

test("static pages render", () => {
  render(<><About/><Contacts/></>);

  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(2);
});

test("gallery page decodes the slug before the lookup", async () => {
  jest.mocked(getGalleryItem).mockResolvedValue(item);

  render(await JobSlug(params("cyber%2Dgirls")));

  expect(getGalleryItem).toHaveBeenCalledWith("cyber-girls");
  expect(screen.getByRole("heading", { level: 1, name: "Cyber Girls" })).toBeInTheDocument();
});

test("gallery page is not found for an unknown slug", async () => {
  jest.mocked(getGalleryItem).mockResolvedValue(null);

  await expect(JobSlug(params("missing"))).rejects.toThrow("NOT_FOUND");
});

test("gallery metadata follows the item", async () => {
  jest.mocked(getGalleryItem).mockResolvedValueOnce(item).mockResolvedValueOnce(null);

  await expect(generateMetadata(params("cyber-girls"))).resolves.toEqual({ title: "Cyber Girls", description: "Neon" });
  await expect(generateMetadata(params("missing"))).resolves.toEqual({ title: "Not found", description: "Not found" });
});

test.each([LoadingAbout, LoadingContacts, LoadingSlug, LoadingJobs, LoadingNft])("%p shows a loading state", (Loading) => {
  render(<Loading/>);

  expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
});
