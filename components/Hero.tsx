"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        // As ondas entram pela direita, como uma maré
        tl.from(".wave-top", { xPercent: 40, opacity: 0, duration: 1.5, ease: "power2.out" })
          // A logo "abre" como um guarda-sol de frevo
          .from(".hero-logo", { scale: 0.55, rotation: -8, opacity: 0, duration: 1.1, ease: "back.out(1.7)" }, 0.2)
          .from(".hero-tagline", { opacity: 0, y: 14, duration: 0.6 }, "-=0.4");

        // Depois da entrada, as ondas balançam bem de leve
        gsap.to(".wave-top", {
          xPercent: 1,
          yPercent: 0,
          duration: 4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.6,
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" ref={root}>
      <img className="wave-top" src="/img/ondas-topo.webp" width={1200} height={355} alt="" />
      <div className="hero-inner">
        <h1 className="sr-only">Sandálias Olinda</h1>
        <img className="hero-logo" src="/img/logo.webp" width={900} height={597} alt="Sandálias Olinda" />
        <p className="hero-tagline">conforto e beleza!</p>
      </div>
    </section>
  );
}
