import { render, screen, within } from "@testing-library/react";
import { gallerySlugs } from "@/shared/config/constants";
import { getSlugName } from "@/shared/lib/getSlugName";
import AboutView from "./about/AboutView";
import ContactsView from "./contacts/ContactsView";
import HomeView from "./home/HomeView";
import GalleryView from "./job-details/GalleryView";
import JobsView from "./jobs/JobsView";
import NftView from "./nft/NftView";
import ServicesView from "./services/ServicesView";


const headings = (level: number) => screen.getAllByRole("heading", { level }).map((node) => node.textContent);

const job = (id: string) => ({
  _id: `db-${ id }`,
  id,
  name: `Job ${ id }`,
  description: `About ${ id }`,
  image: `/${ id }.png`,
  reference: `slug-${ id }`,
  styleKey: id,
});

const galleryItem = { _id: "1", name: "Cyko", image: "/c.png", collectionDescription: "Masks", images: ["/1.png", "/2.png", "/3.png"] };

test("home shows the first image as hero and links to work and contacts", () => {
  render(<HomeView dataHome={ [{ _id: "1", image: "/hero.png" }, { _id: "2", image: "/two.png" }] }/>);

  expect(screen.getByRole("img", { name: "Artwork by Mythrivium" }).getAttribute("src")).toContain("hero.png");
  expect(screen.getByRole("link", { name: "View work" })).toHaveAttribute("href", "/jobs");
  expect(headings(1)).toEqual(["NFT collections, made end to end."]);
});

test("each job links to its collection by reference", () => {
  render(<JobsView jobsData={ [job("1"), job("2")] }/>);

  const links = screen.getAllByRole("link", { name: "View collection" });
  expect(links.map((link) => link.getAttribute("href"))).toEqual(["/jobs/slug-1", "/jobs/slug-2"]);
});

test("nft page lists every item by name", () => {
  render(<NftView nftData={ [{ ...galleryItem, name: "Art" }, { ...galleryItem, _id: "2", name: "PFP" }] }/>);

  expect(screen.getByText("Art")).toBeInTheDocument();
  expect(screen.getByText("PFP")).toBeInTheDocument();
});

test("services are grouped by four and lose the trailing dash", () => {
  const data = [
    { _id: "a", type: "text" as const, title: "First", content: ["Sketching -", "3D"] },
    { _id: "b", type: "image" as const, src: "/b.png" },
    { _id: "c", type: "image" as const },
    { _id: "d", type: "image" as const, src: "/d.png" },
    { _id: "e", type: "text" as const, title: "Second" },
    { _id: "f", type: "image" as const, src: "/f.png" },
  ];
  const { container } = render(<ServicesView servicesData={ data }/>);

  const [first, second] = container.querySelectorAll<HTMLElement>(".row");
  expect(within(first).getByRole("heading", { name: "First" })).toBeInTheDocument();
  expect(within(first).getByText("Sketching")).toBeInTheDocument();
  expect(first.querySelectorAll("img")).toHaveLength(2);
  expect(within(second).getByRole("heading", { name: "Second" })).toBeInTheDocument();
  expect(second.querySelectorAll("img")).toHaveLength(1);
});

test("about page has both studio sections", () => {
  render(<AboutView/>);

  expect(headings(2)).toEqual(expect.arrayContaining(["Our team", "Our mission"]));
});

test("contacts page has the form", () => {
  render(<ContactsView/>);

  expect(screen.getByRole("button", { name: "Send" })).toBeInTheDocument();
});

test.each([0, gallerySlugs.length - 1, 1])("gallery pager wraps around from position %i", (index) => {
  render(<GalleryView item={ galleryItem } slug={ gallerySlugs[index] }/>);
  const count = gallerySlugs.length;
  const prev = gallerySlugs[(index - 1 + count) % count];
  const next = gallerySlugs[(index + 1) % count];

  const links = within(screen.getByRole("navigation", { name: "Collections" })).getAllByRole("link");
  expect(links.map((link) => link.getAttribute("href"))).toEqual([`/jobs/${ prev }`, `/jobs/${ next }`]);
  expect(links[0]).toHaveTextContent(getSlugName(prev));
  expect(screen.getAllByRole("img")).toHaveLength(3);
});

test("gallery without a listed slug has no pager", () => {
  render(<GalleryView item={ galleryItem } slug="unlisted"/>);

  expect(screen.queryByRole("navigation", { name: "Collections" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Back to work" })).toHaveAttribute("href", "/jobs");
});
