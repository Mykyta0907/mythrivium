import "@testing-library/jest-dom";


jest.mock("mongodb", () => ({
  MongoClient: jest.fn(() => ({ connect: jest.fn(() => Promise.reject(new Error("MongoDB is not mocked"))) })),
}));

jest.mock("nodemailer", () => ({
  createTransport: jest.fn(() => ({ sendMail: jest.fn(() => Promise.reject(new Error("Mail is not mocked"))) })),
}));

if (typeof window !== "undefined") {
  window.IntersectionObserver = jest.fn(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  })) as unknown as typeof IntersectionObserver;

  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
}
