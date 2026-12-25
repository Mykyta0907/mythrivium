import { fireEvent, render, screen } from "@testing-library/react";
import ArtMarquee from "./ArtMarquee";


test("renders nothing without images", () => {
  const { container } = render(<ArtMarquee images={ [] }/>);

  expect(container).toBeEmptyDOMElement();
});

test("repeats a short list to fill both copies of the track", () => {
  const { container } = render(<ArtMarquee images={ ["/a.png", "/b.png"] }/>);

  expect(container.querySelectorAll("img")).toHaveLength(8);
});

test("the animation can be paused and resumed", () => {
  render(<ArtMarquee images={ ["/a.png"] }/>);
  const region = screen.getByRole("region", { name: "Studio artwork" });

  fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
  expect(region).toHaveClass("marquee--paused");

  fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
  expect(region).not.toHaveClass("marquee--paused");
});
