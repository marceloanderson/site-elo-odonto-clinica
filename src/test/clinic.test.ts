import { describe, expect, it } from "vitest";
import { clinic, whatsappLink } from "@/lib/clinic";

describe("Clinic contact destinations", () => {
  it("uses the official Instagram supplied by the clinic", () => {
    expect(clinic.instagram).toBe("https://www.instagram.com/eloodontoclinica/");
  });
  it("uses the Google Maps destination supplied by the clinic", () => {
    expect(clinic.maps).toBe("https://maps.app.goo.gl/6p4g5zrqGDnuhcjVA");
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
