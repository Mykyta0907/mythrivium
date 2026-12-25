import { render, screen } from "@testing-library/react";
import CtaBand from "./CtaBand";
import MotionProvider from "./MotionProvider";
import Reveal from "./Reveal";


test("call to action leads to the contact page", () => {
  render(<CtaBand/>);

  expect(screen.getByRole("heading", { name: "Commission a collection" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "/contacts");
});

test("motion wrappers keep their content in the document", () => {
  render(<MotionProvider><Reveal><p>Content</p></Reveal></MotionProvider>);

  expect(screen.getByText("Content")).toBeInTheDocument();
});
