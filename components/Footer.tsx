"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // O símbolo gira conforme a página rola
        gsap.to(".symbol", {
          rotation: 360,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        });
        // O casario aparece da esquerda para a direita
        gsap.from(".casario", {
          clipPath: "inset(0 100% 0 0)",
          duration: 1.6,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ".casario", start: "top 90%" },
        });
        gsap.from(".wave-base", {
          yPercent: 45,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".wave-base", start: "top 100%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer className="footer" ref={root}>
      <img className="symbol" src="/img/simbolo.webp" width={420} height={411} alt="" />
      <p className="footer-name">Sandálias Olinda</p>
      <p className="footer-tag">conforto e beleza!</p>
      <img className="casario" src="/img/casario.webp" width={1400} height={474} alt="Casario colorido de Olinda" />
      <img className="wave-base" src="/img/ondas-base.png" width={1600} height={400} alt="" />
    </footer>
  );
}
