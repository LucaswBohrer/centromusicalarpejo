"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export default function Reveal({
  children, delay = 0, className, y = 26,
}: {
  children: ReactNode; delay?: number; className?: string; y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function TituloSecao({
  kicker, titulo, escuro = false,
}: {
  kicker: string; titulo: ReactNode; escuro?: boolean;
}) {
  return (
    <Reveal>
      <p className={`flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.28em] ${escuro ? "text-ambar" : "text-azul"}`}>
        <span aria-hidden className={`h-[3px] w-9 rounded-full ${escuro ? "bg-ambar" : "bg-azul"}`} />
        {kicker}
      </p>
      <h2 className={`mt-4 font-display text-[2.55rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl ${escuro ? "text-creme" : "text-navy"}`}>
        {titulo}
      </h2>
    </Reveal>
  );
}

/* Equalizador vivo — barras de som dançando (respeita reduced-motion) */
const ALTURAS = [0.45, 0.8, 0.6, 1, 0.55, 0.9, 0.7, 0.4, 0.85, 0.62, 0.95, 0.5, 0.75, 0.58, 0.88, 0.42];
const CORES_EQ = ["bg-ambar", "bg-azul-claro", "bg-coral", "bg-ouro"];

export function Equalizador({ className = "", barras = 16, altura = 44 }: { className?: string; barras?: number; altura?: number }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className={`flex items-end gap-[5px] ${className}`}>
      {ALTURAS.slice(0, barras).map((h, i) => (
        <motion.span
          key={i}
          className={`w-[5px] origin-bottom rounded-full ${CORES_EQ[i % CORES_EQ.length]}`}
          style={{ height: altura }}
          initial={{ scaleY: h }}
          animate={reduce ? { scaleY: h } : { scaleY: [h, 0.25 + ((i * 37) % 70) / 100, h * 0.7, h] }}
          transition={{ duration: 1.5 + (i % 5) * 0.22, repeat: Infinity, ease: "easeInOut", delay: i * 0.07 }}
        />
      ))}
    </div>
  );
}
