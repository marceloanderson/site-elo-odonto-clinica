import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { BookingButton } from "@/components/elo/booking-button";
import { clinic } from "@/lib/clinic";

describe("BookingButton", () => {
  it("renders a direct link to WhatsApp with default text and configured phone", () => {
    const html = renderToString(<BookingButton>Agendar avaliação</BookingButton>);

    expect(html).toContain(`https://wa.me/${clinic.whatsapp}`);
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(decodeURIComponent(html)).toContain("uma avaliação");
  });

  it("includes custom treatment in WhatsApp message parameter", () => {
    const html = renderToString(
      <BookingButton treatment="um Raio-X Panorâmico">Agendar exame</BookingButton>,
    );

    expect(decodeURIComponent(html)).toContain("um Raio-X Panorâmico");
  });

  it("renders floating button with proper accessibility label", () => {
    const html = renderToString(<BookingButton floating className="floating-whatsapp" />);

    expect(html).toContain(`https://wa.me/${clinic.whatsapp}`);
    expect(html).toContain("floating-whatsapp");
    expect(html).toContain("Agendar pelo WhatsApp");
  });
});
