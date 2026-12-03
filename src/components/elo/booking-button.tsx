import type { ReactNode } from "react";
import { MessageCircle, ArrowUpRight, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { clinic, whatsappLink } from "@/lib/clinic";

export function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m4.3 19.5-1.2 2 4.9-1.2a9.4 9.4 0 1 0-3.7-3.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.3 7.2c-.8-.1-1.3.7-1.1 1.7.6 3.5 3.5 6.3 6.6 7 .9.2 2-.8 1.9-1.5l-2.1-1.2-1.1 1c-1.4-.6-2.8-2-3.4-3.4l1-1.1-1-2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BookingButton({
  children = "Agendar avaliação",
  treatment,
  variant = "booking",
  className,
  floating = false,
}: {
  children?: ReactNode;
  treatment?: string;
  variant?: "booking" | "editorial" | "sage" | "outline";
  className?: string;
  floating?: boolean;
}) {
  const href = whatsappLink(clinic.whatsapp, treatment);
  const content = (
    <>
      <WhatsAppIcon className={floating ? "size-6" : "size-4"} />
      {floating ? <span className="sr-only">Agendar pelo WhatsApp</span> : children}
    </>
  );
  if (href)
    return (
      <Button asChild variant={variant} size={floating ? "icon" : "cta"} className={className}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={floating ? "Agendar pelo WhatsApp" : undefined}
          title={floating ? "Agendar pelo WhatsApp" : undefined}
        >
          {content}
        </a>
      </Button>
    );
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant={variant}
          size={floating ? "icon" : "cta"}
          className={className}
          title={floating ? "Agendar pelo WhatsApp" : undefined}
        >
          {content}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[calc(100%-32px)] sm:max-w-md">
        <DialogHeader>
          <div className="treatment-icon mb-3">
            <MessageCircle />
          </div>
          <DialogTitle>Vamos cuidar do seu sorriso?</DialogTitle>
          <DialogDescription className="pt-3 leading-relaxed">
            O WhatsApp da clínica será disponibilizado em breve. Enquanto isso, fale com a Elo pelo
            Instagram oficial.
          </DialogDescription>
        </DialogHeader>
        <Button variant="sage" size="cta" asChild>
          <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">
            <Instagram />
            Falar com a Elo
            <ArrowUpRight />
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
