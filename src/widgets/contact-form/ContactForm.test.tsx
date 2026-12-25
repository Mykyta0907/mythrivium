import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ContactForm from "./ContactForm";


const fetchMock = jest.fn();

const fill = () => {
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "visitor@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
  fireEvent.click(screen.getByRole("checkbox"));
};
const send = () => fireEvent.click(screen.getByRole("button", { name: "Send" }));

beforeEach(() => {
  process.env.NEXT_PUBLIC_BASE_URL = "http://site.test";
  fetchMock.mockReset().mockResolvedValue({ ok: true });
  global.fetch = fetchMock;
});

test("marks all three fields and sends nothing when empty", async () => {
  render(<ContactForm/>);
  send();

  const fields = [screen.getByLabelText("Email"), screen.getByLabelText("Message"), screen.getByRole("checkbox")];
  await waitFor(() => fields.forEach((field) => expect(field).toHaveAttribute("aria-invalid", "true")));
  fields.forEach((field) => expect(field).toHaveAccessibleDescription(/.+/));
  expect(fetchMock).not.toHaveBeenCalled();
});

test("posts email and message, then clears the form", async () => {
  render(<ContactForm/>);
  fill();
  send();

  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Message sent successfully!"));
  expect(fetchMock).toHaveBeenCalledWith("http://site.test/api/contacts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "visitor@example.com", message: "Hello there" }),
  });
  expect(screen.getByLabelText("Email")).toHaveValue("");
  expect(screen.getByLabelText("Message")).toHaveValue("");
});

test("drops the success message when the next submit is invalid", async () => {
  render(<ContactForm/>);
  fill();
  send();
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Message sent successfully!"));

  send();

  await waitFor(() => expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true"));
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});

test.each([
  ["the server answers with an error", () => fetchMock.mockResolvedValueOnce({ ok: false, status: 500 })],
  ["the network fails", () => fetchMock.mockRejectedValueOnce(new Error("offline"))],
])("keeps the text and allows a retry when %s", async (_, fail) => {
  fail();
  render(<ContactForm/>);
  fill();
  send();

  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Failed to send message"));
  expect(screen.getByLabelText("Message")).toHaveValue("Hello there");

  send();
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Message sent successfully!"));
});
