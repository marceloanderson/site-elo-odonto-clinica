import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Heart,
  Instagram,
  MapPin,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Zap,
  MessageCircle,
  CheckCircle2,
  Users,
} from "lucide-react";
import { Header } from "@/components/elo/header";
import { Brand, BrandSymbol } from "@/components/elo/brand";
import { BookingButton, WhatsAppIcon } from "@/components/elo/booking-button";
import { Button } from "@/components/ui/button";
import { useSiteMotion } from "@/components/elo/motion";
import { clinic, formatPhone, navigation, whatsappLink } from "@/lib/clinic";
import smileImage from "@/assets/elo-smile.jpg";
import panoramicImage from "@/assets/elo-panoramico.jpg";
import spaceImagePrincipal from "@/assets/principal.png";
import shareImage from "@/assets/share-image.png";
import teamImage from "@/assets/team-elo.jpg";

const title = "Elo Odonto Clínica | Odontologia moderna e Raio-X Panorâmico";
const description =
  "Seu sorriso merece um cuidado próximo. Conheça a Elo Odonto Clínica: atendimento acolhedor, tratamentos odontológicos e Raio-X Panorâmico no local.";

const productionDomain = "https://site-elo-odonto-clinica.vercel.app";
const baseUrl = (clinic.siteUrl || productionDomain).replace(/\/$/, "");
const canonicalUrl = `${baseUrl}/`;
const ogImageUrl = shareImage.startsWith("http")
  ? shareImage
  : `${baseUrl}${shareImage.startsWith("/") ? "" : "/"}${shareImage}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: clinic.name },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:secure_url", content: ogImageUrl },
      { property: "og:image:alt", content: title },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "635" },
      { property: "og:image:height", content: "643" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
      { name: "twitter:image:alt", content: title },
      {
        name: "google-site-verification",
        content: "rckxLr6_sSpgDnokcYkJLvGj_uRdFTmzCpfHDKgs2ek",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Dentist",
          name: clinic.name,
          description,
          image: ogImageUrl,
          url: canonicalUrl,
          ...(clinic.whatsapp ? { telephone: `+${clinic.whatsapp.replace(/\D/g, "")}` } : {}),
          ...(clinic.email ? { email: clinic.email } : {}),
          ...(clinic.address
            ? {
                address: {
                  "@type": "PostalAddress",
                  streetAddress: clinic.address,
                  addressLocality: clinic.city,
                  addressRegion: clinic.region,
                  postalCode: clinic.postalCode,
                  addressCountry: "BR",
                },
              }
            : {}),
          hasMap: clinic.maps,
          sameAs: [clinic.instagram],
          availableService: { "@type": "MedicalProcedure", name: "Raio-X Panorâmico no local" },
        }),
      },
    ],
  }),
  component: Index,
});

const treatments = [
  {
    icon: ShieldCheck,
    title: "Check-up e prevenção",
    description:
      "Cuidar hoje faz toda a diferença amanhã. Avaliação, limpeza e orientação para manter seu sorriso saudável.",
    treatment: "uma avaliação preventiva",
  },
  {
    icon: Sparkles,
    title: "Estética do sorriso",
    description:
      "Clareamento e restaurações estéticas, com indicação individual e cuidado com a sua naturalidade.",
    treatment: "uma avaliação estética",
  },
  {
    icon: Smile,
    title: "Alinhamento do sorriso",
    description:
      "Conheça as possibilidades para alinhar seus dentes, sempre a partir de uma avaliação profissional.",
    treatment: "uma avaliação de alinhamento",
  },
  {
    icon: Heart,
    title: "Cuidado e acolhimento",
    description:
      "Uma dor, um incômodo ou uma dúvida? Estamos aqui para ouvir você e orientar os próximos passos.",
    treatment: "uma avaliação odontológica",
  },
];
const differences = [
  {
    icon: Heart,
    title: "Gente cuidando de gente",
    text: "Escuta de verdade, respeito ao seu tempo e um atendimento que faz você se sentir à vontade.",
  },
  {
    icon: ScanLine,
    title: "Tecnologia bem pertinho",
    text: "Raio-X Panorâmico na própria clínica. Mais praticidade para acompanhar cada etapa do seu cuidado.",
  },
  {
    icon: MessageCircle,
    title: "Tudo às claras",
    text: "Explicamos as opções de tratamento com uma conversa simples, para você decidir com confiança.",
  },
  {
    icon: Zap,
    title: "Menos complicação",
    text: "Agendamento pelo WhatsApp e uma equipe pronta para ajudar. Cuidar de você pode ser mais simples.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}

function Index() {
  useSiteMotion();
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main id="conteudo">
        <section id="inicio" className="hero">
          <img
            className="hero-image"
            src={smileImage}
            alt="Jovem sorrindo em um ambiente odontológico acolhedor, imagem ilustrativa"
            width={1264}
            height={848}
            fetchPriority="high"
          />
          <div className="site-container">
            <div className="hero-content reveal">
              <div className="hero-label">
                <span className="eyebrow-dot" />
                Um novo espaço. Um cuidado mais próximo.
              </div>
              <h1 className="hero-title">
                Seu sorriso.
                <br />
                Sua história.
                <br />
                <em>Nosso elo.</em>
              </h1>
              <p className="hero-description">
                Na Elo Odonto Clínica, tecnologia e acolhimento se encontram para cuidar de você.
                Sem complicação, no seu tempo.
              </p>
              <div className="hero-actions">
                <BookingButton>
                  Agendar pelo WhatsApp
                  <ArrowUpRight />
                </BookingButton>
                <Button variant="editorial" asChild>
                  <a href="#sobre">
                    Conheça a Elo
                    <ArrowRight />
                  </a>
                </Button>
              </div>
              <p className="hero-note">
                <CheckCircle2 className="size-3.5" />
                Seu primeiro passo para um sorriso bem cuidado.
              </p>
            </div>
          </div>
          <div className="hero-floating float-in">
            <div className="hero-floating-icon">
              <ScanLine className="size-6" />
            </div>
            <div>
              <strong>Raio-X Panorâmico no local</strong>
              <span>Mais praticidade. Mais tempo para você.</span>
            </div>
            <ArrowUpRight className="ml-3 size-4 text-sage-dark" />
          </div>
        </section>

        <div className="trust-strip">
          <div className="site-container grid grid-cols-2 gap-y-5 md:grid-cols-4">
            <div className="trust-item" data-reveal>
              <Heart className="size-5 text-sage-dark" />
              Atendimento humanizado
            </div>
            <div className="trust-item" data-reveal>
              <ScanLine className="size-5 text-sage-dark" />
              Raio-X na própria clínica
            </div>
            <div className="trust-item" data-reveal>
              <Sparkles className="size-5 text-sage-dark" />
              Um espaço novo e acolhedor
            </div>
            <div className="trust-item" data-reveal>
              <MessageCircle className="size-5 text-sage-dark" />
              Agendamento descomplicado
            </div>
          </div>
        </div>

        <section id="sobre" className="section-space">
          <div className="site-container about-layout">
            <div data-reveal>
              <Eyebrow>Conheça a Elo Odonto Clínica</Eyebrow>
              <h2 className="section-heading mt-5">
                Mais que uma clínica.
                <br />
                Um time dedicado a você.
              </h2>
              <p className="section-copy mt-5">
                Acreditamos que um sorriso saudável nasce da confiança e do cuidado próximo. Na Elo,
                reunimos profissionais apaixonados pela odontologia em um espaço acolhedor, com
                tecnologia avançada e respeito ao seu tempo.
              </p>
              <div className="benefit-row">
                <Users />
                <div>
                  <h3>Corpo clínico integrado e experiente</h3>
                  <p>
                    Dentistas dedicados a planejar cada etapa do seu tratamento com segurança,
                    clareza e acompanhamento contínuo.
                  </p>
                </div>
              </div>
              <div className="benefit-row">
                <Heart />
                <div>
                  <h3>Atendimento humanizado e escuta de verdade</h3>
                  <p>
                    Aqui você é acolhido sem pressa. Explicamos cada detalhe com transparência para
                    você decidir com total tranquilidade.
                  </p>
                </div>
              </div>
              <div className="benefit-row">
                <Sparkles />
                <div>
                  <h3>Estrutura completa e moderna</h3>
                  <p>
                    Consultórios planejados para seu bem-estar, com tecnologia e exames integrados
                    para sua comodidade.
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <BookingButton>
                  Conversar com nossa equipe
                  <ArrowUpRight />
                </BookingButton>
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
                Atendimento com hora marcada para acolher você com exclusividade.
              </p>
            </div>
            <div
              className="about-photo"
              data-reveal
              style={{ "--delay": "120ms" } as React.CSSProperties}
            >
              <img
                src={teamImage}
                alt="Corpo clínico da Elo Odonto Clínica reunido no consultório"
                width={853}
                height={1280}
                loading="lazy"
              />
              <div className="about-photo-label">
                <Users className="size-3.5 text-sage-dark" />
                CORPO CLÍNICO ELO
              </div>
              <span className="image-caption">Equipe dedicada ao seu sorriso</span>
            </div>
          </div>
        </section>

        <section id="raio-x" className="section-space bg-surface">
          <div className="site-container xray-layout">
            <div className="xray-photo" data-reveal>
              <img
                src={panoramicImage}
                alt="Equipamento digital moderno de Raio-X Panorâmico na clínica, tecnologia diagnóstica no local"
                width={1200}
                height={1165}
                loading="lazy"
              />
              <div className="xray-photo-label">
                <ScanLine className="size-3.5 text-sage-dark" />
                TECNOLOGIA QUE APROXIMA
              </div>
              <span className="image-caption">Equipamento de Raio-X Panorâmico digital</span>
            </div>
            <div data-reveal style={{ "--delay": "120ms" } as React.CSSProperties}>
              <Eyebrow>Mais praticidade para você</Eyebrow>
              <h2 className="section-heading mt-5">
                Seu Raio-X Panorâmico.
                <br />
                Aqui mesmo, na Elo.
              </h2>
              <p className="section-copy mt-5">
                Da avaliação ao exame, tudo mais perto. Na Elo, você faz seu Raio-X Panorâmico no
                próprio local, sem precisar se deslocar para outro laboratório.
              </p>
              <div className="benefit-row">
                <Clock3 />
                <div>
                  <h3>Menos deslocamentos, mais tempo</h3>
                  <p>Seu exame na clínica. Uma etapa a menos na sua rotina.</p>
                </div>
              </div>
              <div className="benefit-row">
                <ScanLine />
                <div>
                  <h3>Uma visão mais completa do seu sorriso</h3>
                  <p>Imagens que ajudam o profissional a avaliar e planejar seu cuidado.</p>
                </div>
              </div>
              <div className="benefit-row">
                <CheckCircle2 />
                <div>
                  <h3>Mais agilidade nos próximos passos</h3>
                  <p>Avaliação e exame próximos para um cuidado bem conectado.</p>
                </div>
              </div>
              <div className="mt-7">
                <BookingButton treatment="um Raio-X Panorâmico">
                  Agendar avaliação ou exame
                  <ArrowUpRight />
                </BookingButton>
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
                A realização do exame depende de indicação profissional.
              </p>
            </div>
          </div>
        </section>

        <section id="tratamentos" className="section-space bg-surface">
          <div className="site-container">
            <div
              data-reveal
              className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
            >
              <div>
                <Eyebrow>Cuidado em cada detalhe</Eyebrow>
                <h2 className="section-heading mt-5">
                  Um sorriso saudável.
                  <br />
                  Do seu jeito.
                </h2>
              </div>
              <p className="section-copy max-w-[310px]">
                Do cuidado de rotina aos novos planos para o seu sorriso. Vamos descobrir juntos o
                que você precisa?
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {treatments.map(
                ({ icon: Icon, title: treatmentTitle, description: text, treatment }, i) => (
                  <article
                    className="treatment-card"
                    data-reveal
                    style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
                    key={treatmentTitle}
                  >
                    <div className="treatment-icon">
                      <Icon className="size-5" />
                    </div>
                    <h3>{treatmentTitle}</h3>
                    <p>{text}</p>
                    <BookingButton
                      variant="editorial"
                      treatment={treatment}
                      className="mt-auto justify-start px-0"
                    >
                      Conversar com a Elo
                      <ArrowUpRight />
                    </BookingButton>
                  </article>
                ),
              )}
            </div>
            <p className="mt-6 flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0" />
              Cada sorriso é único. Os tratamentos são indicados após avaliação individual por um
              profissional.
            </p>
          </div>
        </section>

        <section id="diferenciais" className="section-space difference-band">
          <div className="site-container">
            <div
              data-reveal
              className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
            >
              <div>
                <Eyebrow>Conexão que faz a diferença</Eyebrow>
                <h2 className="section-heading mt-5">
                  Não é só sobre dentes.
                  <br />É sobre você.
                </h2>
              </div>
              <p className="max-w-[300px] text-sm leading-relaxed text-inverse-muted">
                Acreditamos que um bom cuidado começa com uma boa conexão. Esse é o nosso jeito de
                fazer odontologia.
              </p>
            </div>
            <div className="difference-grid">
              {differences.map(({ icon: Icon, title: itemTitle, text }, i) => (
                <div
                  className="difference-item"
                  data-reveal
                  style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
                  key={itemTitle}
                >
                  <Icon className="size-6" />
                  <h3>{itemTitle}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-container">
            <div
              data-reveal
              className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
            >
              <div>
                <Eyebrow>A nossa conexão continua</Eyebrow>
                <h2 className="section-heading mt-5">
                  Mais perto, também
                  <br />
                  fora da clínica.
                </h2>
              </div>
              <Button variant="outline" size="cta" asChild>
                <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="size-4" />
                  {clinic.instagramHandle}
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <a
                data-reveal
                className="social-tile"
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dicas de cuidado no Instagram da Elo"
              >
                <span className="social-tile-tag">CUIDADO NO DIA A DIA</span>
                <span className="social-tile-copy">
                  Pequenos hábitos.
                  <br />
                  Grandes sorrisos.
                </span>
                <BrandSymbol className="social-art" />
                <span className="social-tile-corner">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
              <a
                data-reveal
                className="social-tile"
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conheça o espaço da Elo no Instagram"
              >
                <img
                  src={spaceImagePrincipal}
                  alt="Conceito de ambiente odontológico acolhedor, imagem ilustrativa"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
                <span className="social-tile-tag">UM ESPAÇO PARA VOCÊ</span>
                <span className="social-tile-corner">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
              <a
                className="social-tile bg-secondary"
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Novidades da Elo no Instagram"
              >
                <span className="social-tile-tag">VEM FAZER PARTE</span>
                <span className="social-tile-copy">
                  Seu próximo
                  <br />
                  sorriso começa
                  <br />
                  com um elo.
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <Instagram className="size-4" />
                  {clinic.instagramHandle}
                </div>
                <span className="social-tile-corner">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Bastidores, dicas e novidades. Acompanhe o perfil oficial da Elo no Instagram.
            </p>
          </div>
        </section>

        <section id="contato" className="section-space bg-surface">
          <div className="site-container contact-layout">
            <div>
              <Eyebrow>Vamos nos encontrar?</Eyebrow>
              <h2 className="section-heading mt-5">
                Seu novo espaço
                <br />
                de cuidado está aqui.
              </h2>
              <p className="section-copy mt-5 max-w-[370px]">
                Será um prazer conhecer você. Fale com a nossa equipe e dê o primeiro passo para
                cuidar do seu sorriso.
              </p>
              <div className="mt-7 flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-sage-dark" />
                <div>
                  <p className="text-sm font-semibold">Elo Odonto Clínica</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {clinic.address || "Encontre a nossa localização no Google Maps."}
                  </p>
                  {clinic.city && (
                    <p className="text-xs text-muted-foreground">
                      {clinic.city} – {clinic.region}
                    </p>
                  )}
                  <a
                    href={clinic.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-sage-dark"
                  >
                    Ver como chegar
                    <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
              {clinic.email && (
                <a
                  className="mt-4 block text-sm text-muted-foreground"
                  href={`mailto:${clinic.email}`}
                >
                  {clinic.email}
                </a>
              )}
              <div className="mt-7">
                <BookingButton>
                  Vamos agendar seu cuidado?
                  <ArrowUpRight />
                </BookingButton>
              </div>
              <p className="mt-3 text-[11px] text-muted-foreground">
                Uma conversa simples. Um cuidado mais próximo.
              </p>
            </div>
            <div className="location-panel" data-reveal>
              <div className="location-pattern" aria-hidden="true" />
              <div className="location-pin">
                <MapPin className="size-8" />
              </div>
              <div className="location-label">
                <p className="text-sm font-semibold">Seu caminho até a Elo</p>
                <p className="mt-1 text-xs text-muted-foreground">Estamos te esperando.</p>
              </div>
              <Button variant="sage" size="cta" asChild>
                <a href={clinic.maps} target="_blank" rel="noopener noreferrer">
                  Abrir no Google Maps
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container">
          <div className="grid gap-9 sm:grid-cols-[1.7fr_1fr_1fr]">
            <div>
              <Brand />
              <p className="mt-5 max-w-[270px] text-xs leading-relaxed text-muted-foreground">
                Odontologia com tecnologia, acolhimento
                <br />e uma conexão de verdade com você.
              </p>
              <div className="mt-4 flex gap-2">
                {clinic.whatsapp && (
                  <Button variant="editorial" size="icon" asChild>
                    <a
                      href={whatsappLink(clinic.whatsapp) ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp da Elo"
                    >
                      <WhatsAppIcon />
                    </a>
                  </Button>
                )}
                <Button variant="editorial" size="icon" asChild>
                  <a
                    href={clinic.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram da Elo"
                  >
                    <Instagram />
                  </a>
                </Button>
                <Button variant="editorial" size="icon" asChild>
                  <a
                    href={clinic.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Localização da Elo"
                  >
                    <MapPin />
                  </a>
                </Button>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-xs font-semibold">Navegação</h3>
              <nav className="flex flex-col gap-3" aria-label="Navegação do rodapé">
                {navigation.map((item) => (
                  <a className="footer-link" key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="mb-4 text-xs font-semibold">Vamos conversar</h3>
              {clinic.whatsapp && (
                <a
                  className="footer-link flex items-center gap-2"
                  href={whatsappLink(clinic.whatsapp) ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {formatPhone(clinic.whatsapp)}
                  <ArrowUpRight className="size-3" />
                </a>
              )}
              <a
                className="footer-link mt-3 flex items-center gap-2"
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {clinic.instagramHandle}
                <ArrowUpRight className="size-3" />
              </a>
              <a
                className="footer-link mt-3 flex items-center gap-2"
                href={clinic.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Encontre a clínica
                <ArrowUpRight className="size-3" />
              </a>
              <p className="mt-6 text-[10px] leading-relaxed text-muted-foreground">
                {clinic.cro || "Responsável técnico e CRO: a informar."}
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-5 text-[10px] text-muted-foreground sm:flex-row">
            <span>© 2026 Elo Odonto Clínica. Todos os direitos reservados.</span>
            <span>Seu sorriso. Sua história. Nosso elo.</span>
          </div>
        </div>
      </footer>
      <BookingButton floating className="floating-whatsapp" />
    </>
  );
}
