import { fireEvent, render, screen, within } from "@testing-library/react";
import SiteHeader from "./SiteHeader";


jest.mock("next/navigation", () => ({
  usePathname: () => "/jobs/cyko",
}));


const openMenu = () => {
  fireEvent.click(screen.getByRole("button", { name: "Menu" }));
  return screen.getByRole("dialog", { name: "Menu" });
};

test("header exposes navigation, current page and call to action", () => {
  render(<SiteHeader/>);
  const nav = screen.getByRole("navigation", { name: "Main" });

  expect(within(nav).getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page");
  expect(within(nav).getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");
  expect(within(nav).getAllByRole("link")).toHaveLength(5);
  expect(screen.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "/contacts");
});

test("menu opens and closes with its button", () => {
  render(<SiteHeader/>);
  const dialog = openMenu();

  fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));

  expect(dialog).not.toHaveAttribute("open");
});

test("menu closes when a link is followed", () => {
  render(<SiteHeader/>);
  const dialog = openMenu();

  fireEvent.click(within(dialog).getByRole("link", { name: "About" }));

  expect(dialog).not.toHaveAttribute("open");
});
