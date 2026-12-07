import { useEffect } from "react";

/** Lightweight scroll interactions: reveal on scroll, header state, active nav link. No libraries. */
export function useSiteMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let io: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      root.classList.add("motion-ready");
      io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-visible"); io?.unobserve(e.target); }
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      items.forEach((el) => io?.observe(el));
    }
    const header = document.querySelector<HTMLElement>(".site-header");
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        header?.classList.toggle("is-scrolled", y > 12);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress?.style.setProperty("--progress", String(max > 0 ? y / max : 0));
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".header-nav a"));
    const sections = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute("href") ?? "")).filter((s): s is HTMLElement => !!s);
    const nav = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => nav.observe(s));
    return () => { io?.disconnect(); nav.disconnect(); window.removeEventListener("scroll", onScroll); root.classList.remove("motion-ready"); };
  }, []);
}
