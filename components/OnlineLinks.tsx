"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowUpRightFromSquare, FaBagShopping, FaGlobe, FaTiktok } from "react-icons/fa6";
import { STORE_LINKS, type StoreLink } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS: Record<StoreLink["id"], React.ReactNode> = {
  site: <img src="./img/Simbolo_Olinda.png" aria-hidden />,
  magalu: <FaBagShopping aria-hidden />,
  tiktok: <FaTiktok aria-hidden />,
};

export default function OnlineLinks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".online-head", {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });
        // Cards "abrem" da esquerda para a direita, um após o outro
        gsap.from(".store", {
          clipPath: "inset(0 100% 0 0 round 20px)",
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.inOut",
          scrollTrigger: { trigger: ".stores", start: "top 85%" },
        });
        gsap.from(".store-icon", {
          scale: 0,
          rotation: -90,
          duration: 0.7,
          stagger: 0.18,
          delay: 0.35,
          ease: "back.out(2.4)",
          scrollTrigger: { trigger: ".stores", start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  const hover = (e: React.MouseEvent<HTMLAnchorElement>, on: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const icon = el.querySelector(".store-icon");
    const arrow = el.querySelector(".store-arrow");
    gsap.to(icon, { rotation: on ? 14 : 0, scale: on ? 1.12 : 1, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    gsap.to(arrow, { x: on ? 3 : 0, y: on ? -3 : 0, duration: 0.25, ease: "power2.out" });
  };

  return (
    <section className="panel online" ref={root} aria-labelledby="online-title">
      <div className="online-head">
        <h2 id="online-title" className="panel-title">Prefere comprar on-line?</h2>
        <p className="contact-copy">Você também encontra nossos produtos em nossas plataformas digitais:</p>
      </div>

      <ul className="stores">
        {STORE_LINKS.map((s) => (
          <li key={s.id}>
            <a
              className={`store store-${s.id}`}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(e) => hover(e, true)}
              onMouseLeave={(e) => hover(e, false)}
              onFocus={(e) => hover(e as unknown as React.MouseEvent<HTMLAnchorElement>, true)}
              onBlur={(e) => hover(e as unknown as React.MouseEvent<HTMLAnchorElement>, false)}
            >
              <span className="store-icon">{ICONS[s.id]}</span>
              <span className="store-text">
                <strong>{s.title}</strong>
                <small>{s.subtitle}</small>
              </span>
              <FaArrowUpRightFromSquare className="store-arrow" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
