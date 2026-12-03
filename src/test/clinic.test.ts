import { describe, expect, it } from "vitest";
import { clinic, formatPhone, normalizePhone, whatsappLink } from "@/lib/clinic";

describe("Clinic contact destinations", () => {
  it("uses the official Instagram supplied by the clinic", () => {
    expect(clinic.instagram).toBe("https://www.instagram.com/eloodontoclinica/");
  });

  it("uses the Google Maps destination supplied by the clinic", () => {
    expect(clinic.maps).toBe("https://maps.app.goo.gl/6p4g5zrqGDnuhcjVA");
  });

  it("uses the official WhatsApp number configured for the clinic", () => {
    expect(clinic.whatsapp).toBe("551123623826");
    const link = whatsappLink(clinic.whatsapp);
    expect(link).not.toBeNull();
    expect(link).toContain("https://wa.me/551123623826");
  });

  it("normalizes Brazilian phone numbers correctly", () => {
    expect(normalizePhone("551123623826")).toBe("551123623826");
    expect(normalizePhone("+55 (11) 2362-3826")).toBe("551123623826");
    expect(normalizePhone("1123623826")).toBe("551123623826");
    expect(normalizePhone("(11) 99999-1234")).toBe("5511999991234");
    expect(normalizePhone("5511999991234")).toBe("5511999991234");
    expect(normalizePhone("")).toBeNull();
    expect(normalizePhone("123")).toBeNull();
    expect(normalizePhone("5512345678")).toBeNull();
  });

  it("formats Brazilian phone numbers for human display", () => {
    expect(formatPhone("551123623826")).toBe("(11) 2362-3826");
    expect(formatPhone("551123623826", true)).toBe("+55 (11) 2362-3826");
    expect(formatPhone("5511999991234")).toBe("(11) 99999-1234");
    expect(formatPhone("5511999991234", true)).toBe("+55 (11) 99999-1234");
    expect(formatPhone("invalido")).toBe("invalido");
  });

  it("does not send a visitor to an invented WhatsApp number", () => {
    expect(whatsappLink("")).toBeNull();
    expect(whatsappLink("123")).toBeNull();
  });

  it("sends the requested exam in the WhatsApp message", () => {
    const link = whatsappLink("55 (11) 99999-1234", "um Raio-X Panorâmico");
    expect(link?.split("?")[0]).toBe("https://wa.me/5511999991234");
    expect(decodeURIComponent(link ?? "")).toContain("Gostaria de agendar um Raio-X Panorâmico.");
  });
});
