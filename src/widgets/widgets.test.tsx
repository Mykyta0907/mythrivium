import { render, screen } from "@testing-library/react";
import SiteFooter from "./site-footer/SiteFooter";
import Streaming from "./streaming/Streaming";


test("footer names the studio", () => {
  render(<SiteFooter/>);

  expect(screen.getByRole("contentinfo")).toHaveTextContent("Mythrivium NFT Studio");
});

test("loading screen is announced", () => {
  render(<Streaming/>);

  expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
});
