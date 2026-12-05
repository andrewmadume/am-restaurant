import assert from "node:assert/strict";
import test from "node:test";
import { phonePattern, enquiryLinks } from "../src/enquiry.ts";

test("phone validation uses a browser-compatible Unicode sets expression", () => {
  const pattern = new RegExp(`^(?:${phonePattern})$`, "v");
  for (const value of ["+27 11 123 4567", "(011) 123-4567", "0111234567"])
    assert.equal(pattern.test(value), true, value);
  for (const value of ["abcdefg", "123", "<script>", "1234567@"])
    assert.equal(pattern.test(value), false, value);
});
test("handoffs preserve special characters and line breaks without altering recipients", () => {
  const message = "Name: A & B\nRequests: café + quiet table? 🌿";
  const links = enquiryLinks(
    { email: "bookings@example.com", whatsapp: "+27 (11) 123-4567" },
    message,
    true,
  );
  const whatsapp = new URL(links.whatsapp);
  assert.equal(whatsapp.pathname, "/27111234567");
  assert.equal(whatsapp.searchParams.get("text"), message);
  const email = new URL(links.email);
  assert.equal(email.pathname, "bookings@example.com");
  assert.equal(email.searchParams.get("subject"), "Table reservation enquiry");
  assert.equal(email.searchParams.get("body"), message);
});
test("unconfigured channels do not generate fake recipient links", () => {
  assert.deepEqual(enquiryLinks({ email: "", whatsapp: "" }, "Test", false), {
    email: undefined,
    whatsapp: undefined,
  });
  assert.equal(
    new URL(
      enquiryLinks(
        { email: "contact@example.com", whatsapp: "" },
        "Test",
        false,
      ).email,
    ).searchParams.get("subject"),
    "Website enquiry",
  );
});
