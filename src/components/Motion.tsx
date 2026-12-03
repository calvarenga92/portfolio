"use client";

import { useEffect } from "react";

// Movimento da página: entrada ao rolar, brilho que segue o cursor nos cards,
// inclinação 3D leve e paralaxe. Tudo progressivo: sem JS o conteúdo aparece
// normal, e quem pede menos movimento no sistema não recebe nada disso.
const REVEAL = [
  "main section h2",
  "main section > div > div > p",
  "main [data-reveal]",
  "main .card-fx",
  "main section li",
  "main section figure",
].join(",");

export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const cleanups: Array<() => void> = [];

    // Entrada ao rolar. Só esconde o que ainda está abaixo da dobra,
    // para não piscar o que já está na tela.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const vh = window.innerHeight;
    const seen = new Set<Element>();
    document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
      if (seen.has(el) || el.closest(".reveal")) return;
      seen.add(el);
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const i = Math.max(0, siblings.indexOf(el));
      el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 80}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    cleanups.push(() => io.disconnect());

    // Brilho que segue o cursor e inclinação 3D nos cards.
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) {
      document.querySelectorAll<HTMLElement>(".card-fx").forEach((card) => {
        const tilt = card.hasAttribute("data-tilt");
        let frame = 0;
        const move = (ev: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width;
          const y = (ev.clientY - r.top) / r.height;
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            card.style.setProperty("--mx", `${x * 100}%`);
            card.style.setProperty("--my", `${y * 100}%`);
            if (tilt) {
              card.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
              card.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
            }
          });
        };
        const leave = () => {
          cancelAnimationFrame(frame);
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    }

    // Paralaxe: elementos com data-parallax="0.1" andam um pouco mais devagar que a rolagem.
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (layers.length) {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          for (const el of layers) {
            const k = Number(el.dataset.parallax) || 0.1;
            el.style.setProperty("--py", `${Math.round(y * k)}px`);
          }
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
