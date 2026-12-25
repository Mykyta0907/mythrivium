/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { POST } from "./route";


const sendMail = jest.fn();
const createTransport = nodemailer.createTransport as jest.Mock;

const post = (body: string) =>
    POST(new NextRequest("http://localhost/api/contacts", { method: "POST", body }));

beforeEach(() => {
  process.env.EMAIL_USER = "studio@example.com";
  process.env.EMAIL_PASSWORD = "secret";
  sendMail.mockReset().mockResolvedValue({});
  createTransport.mockReset().mockReturnValue({ sendMail });
});

test("sends the message to the studio with the visitor as reply address", async () => {
  const response = await post(JSON.stringify({ email: "visitor@example.com", message: "Hello there" }));

  expect(response.status).toBe(200);
  expect(createTransport).toHaveBeenCalledWith({
    service: "gmail",
    auth: { user: "studio@example.com", pass: "secret" },
  });
  expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({
    from: "studio@example.com",
    to: "studio@example.com",
    replyTo: "visitor@example.com",
    text: "From: visitor@example.com\n\nHello there",
  }));
});

test("rejects invalid data without sending", async () => {
  const response = await post(JSON.stringify({ email: "nope", message: "   " }));
  const body = await response.json();

  expect(response.status).toBe(400);
  expect(Object.keys(body.errors)).toEqual(["email", "message"]);
  expect(sendMail).not.toHaveBeenCalled();
});

test("answers 500 when the mail server fails", async () => {
  sendMail.mockRejectedValue(new Error("smtp"));
  const response = await post(JSON.stringify({ email: "visitor@example.com", message: "Hello there" }));

  expect(response.status).toBe(500);
});

test("answers 500 for a body that is not JSON", async () => {
  const response = await post("{");

  expect(response.status).toBe(500);
  expect(sendMail).not.toHaveBeenCalled();
});
