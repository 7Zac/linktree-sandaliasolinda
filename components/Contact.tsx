"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaBoxesStacked, FaStore, FaWhatsapp } from "react-icons/fa6";
import { UFS, WHATSAPP_NUMBER } from "@/lib/config";
import { Floating3DParticles } from "@/components/ui/floating-3d-particles";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Mode = "atacado" | "varejo";

const COPY: Record<Mode, { label: string; text: string; message: string }> = {
  atacado: {
    label: "Atacado",
    text: "Para compras em atacado, informe sua cidade e estado para direcionarmos seu atendimento.",
    message: "Olá! Quero comprar no ATACADO.",
  },
  varejo: {
    label: "Varejo",
    text: "Informe sua cidade e estado para encontrarmos os pontos de venda mais próximos de você!",
    message: "Olá! Quero comprar no VAREJO e gostaria de saber os pontos de venda mais próximos.",
  },
};

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const first = useRef(true);
  const [mode, setMode] = useState<Mode>("atacado");
  const [city, setCity] = useState("");
  const [uf, setUf] = useState("");

  // Entrada da seção ao rolar a página
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact-reveal", {
          opacity: 0,
          y: 28,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 82%" },
        });
      });
    },
    { scope: root },
  );

  // Alternância Atacado/Varejo: a "pílula" desliza e o texto troca
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const x = mode === "atacado" ? "0%" : "100%";
    if (first.current) {
      first.current = false;
      gsap.set(pill.current, { xPercent: mode === "atacado" ? 0 : 100 });
      return;
    }
    if (reduce) {
      gsap.set(pill.current, { xPercent: mode === "atacado" ? 0 : 100 });
      return;
    }
    gsap.to(pill.current, { xPercent: mode === "atacado" ? 0 : 100, duration: 0.45, ease: "back.out(1.6)" });
    gsap.fromTo(copyRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    void x;
  }, [mode]);

  const place = [city.trim(), uf].filter(Boolean).join(" - ");
  const text = `${COPY[mode].message}${place ? ` Cidade/Estado: ${place}.` : ""}`;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const ready = city.trim().length > 1 && uf !== "";

  return (
    <section className="panel contact" ref={root} aria-labelledby="contact-title">
      <Floating3DParticles className="floating-particles" quantity={1000} color="#88e7ff" size={2.2} opacity={0.3} />
      <p className="contact-reveal lead">
        Olá! Seja bem-vindo(a) à Sandálias Olinda! Agradecemos pelo seu contato e será um prazer atender você.
      </p>
      <h2 id="contact-title" className="contact-reveal panel-title">
        Você deseja comprar no atacado ou no varejo?
      </h2>

      <div className="contact-reveal toggle" role="tablist" aria-label="Tipo de compra">
        <span className="toggle-pill" ref={pill} aria-hidden />
        {(Object.keys(COPY) as Mode[]).map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            className={`toggle-btn ${mode === m ? "is-on" : ""}`}
            onClick={() => setMode(m)}
            type="button"
          >
            {m === "atacado" ? <FaBoxesStacked aria-hidden /> : <FaStore aria-hidden />}
            {COPY[m].label}
          </button>
        ))}
      </div>

      <p className="contact-reveal contact-copy" ref={copyRef} aria-live="polite">
        {COPY[mode].text}
      </p>

      <div className="contact-reveal fields">
        <label className="field field-city">
          <span>Cidade</span>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Ex.: Juazeiro do Norte"
            autoComplete="address-level2"
          />
        </label>
        <label className="field field-uf">
          <span>Estado</span>
          <select value={uf} onChange={(e) => setUf(e.target.value)} autoComplete="address-level1">
            <option value="">UF</option>
            {UFS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={`button-cta`}>
      <a
        className={`contact-reveal cta ${ready ? "" : "is-disabled"}`}
        href={ready ? href : undefined}
        aria-disabled={!ready}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          if (!ready) e.preventDefault();
        }}
      >
        <FaWhatsapp aria-hidden />
        {ready ? `Falar com a equipe (${COPY[mode].label.toLowerCase()})` : "Informe cidade e estado"}
      </a>
      </div>
    </section>
  );
}
