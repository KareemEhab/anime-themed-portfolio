import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";
import { checkContact, readContact } from "@/lib/contact";

const good = { name: "Mai", email: "mai@example.com", subject: "Hello there", message: "I have a project for you." };
const post = (body: string) => POST(new Request("http://localhost/api/contact", { method: "POST", body }));

afterEach(() => vi.unstubAllGlobals());

describe("contact checks", () => {
  it("accepts a complete message", () => expect(checkContact(good)).toEqual({}));
  it("names every field that needs fixing", () => {
    expect(Object.keys(checkContact(readContact({}))).sort()).toEqual(["email", "message", "name", "subject"]);
  });
  it("keeps line breaks out of everything but the message", () => {
    const read = readContact({ ...good, subject: "Hi\r\nBcc: a@b.co", message: "One\nTwo" });
    expect(read.subject).toBe("Hi Bcc: a@b.co");
    expect(read.message).toBe("One\nTwo");
  });
  it("trims text and ignores other types", () => {
    expect(readContact({ name: "  Mai ", email: 4 })).toEqual({ name: "Mai", email: "", subject: "", message: "" });
    expect(readContact(null).name).toBe("");
  });
});

describe("contact route", () => {
  it("forwards a good message once", async () => {
    const mail = vi.fn(async () => new Response("ok"));
    vi.stubGlobal("fetch", mail);
    expect((await post(JSON.stringify(good))).status).toBe(200);
    expect(mail).toHaveBeenCalledOnce();
  });
  it("does not send bad input", async () => {
    const mail = vi.fn();
    vi.stubGlobal("fetch", mail);
    expect((await post("{")).status).toBe(400);
    expect((await post(JSON.stringify({ ...good, email: "nope" }))).status).toBe(400);
    expect(mail).not.toHaveBeenCalled();
  });
  it("drops bots without telling them", async () => {
    const mail = vi.fn();
    vi.stubGlobal("fetch", mail);
    expect((await post(JSON.stringify({ ...good, website: "x" }))).status).toBe(200);
    expect(mail).not.toHaveBeenCalled();
  });
  it("reports a mail failure", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn(async () => new Response("no", { status: 500 })));
    expect((await post(JSON.stringify(good))).status).toBe(502);
  });
});
