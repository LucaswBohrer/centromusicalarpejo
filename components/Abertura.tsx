"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Equalizador } from "./Reveal";

const PALAVRAS: { texto: string; classe?: string }[] = [
  { texto: "Da" },
  { texto: "primeira", classe: "font-acento font-semibold italic text-ambar" },
  { texto: "nota" },
  { texto: "ao" },
  { texto: "palco.", classe: "text-azul-claro" },
];

const MARQUEE = [
  "Violão", "Guitarra", "Piano", "Teclado", "Canto", "Bateria", "Ukulele",
  "Contrabaixo", "Prática de banda", "1ª aula grátis",
];

export default function Abertura() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="luz-palco relative overflow-hidden text-creme">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-32 sm:px-8 sm:pt-40">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full bg-white/8 px-4 py-2 text-[13px] font-semibold ring-1 ring-white/15">
            <span className="relative flex h-2.5 w-2.5">
              <span aria-hidden className="pulso absolute inline-flex h-full w-full rounded-full bg-ambar" />
              <span aria-hidden className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ambar" />
            </span>
            Aulas voltam em 11/01/2027 — já deixa a tua combinada
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-creme/65">
            <MapPin size={14} className="text-ambar" /> Centro de Dois Irmãos/RS · desde 2022
          </span>
        </motion.div>

        <h1 className="mt-9 max-w-4xl font-display text-[3.4rem] font-extrabold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.6rem]">
          {PALAVRAS.map((p, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                className={`inline-block ${p.classe ?? ""}`}
                initial={reduce ? false : { y: "110%", rotate: 3 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ delay: 0.14 * i + 0.1, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                {p.texto}
                {i < PALAVRAS.length - 1 ? "\u00A0" : ""}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.45fr_1fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-creme/80 sm:text-xl">
              Escola de música que virou centro musical: aulas individuais, em
              grupo e prática de banda, auditório próprio pra aluno tocar pra
              público e loja de instrumentos. Dos 8 aos 76 anos — o repertório
              é o que tu queres aprender.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                href="#agendar"
                className="inline-flex items-center gap-2 rounded-full bg-ambar px-7 py-4 font-bold text-navy shadow-[0_10px_36px_rgba(245,185,63,0.4)]"
              >
                <Sparkles size={18} /> Marcar a 1ª aula grátis
              </motion.a>
              <motion.a
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                href="#instrumentos"
                className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold text-creme ring-1 ring-white/30 transition hover:bg-white/10"
              >
                Ver os instrumentos <ArrowRight size={17} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-end justify-between gap-6 lg:flex-col lg:items-end"
          >
            <Equalizador barras={14} altura={56} />
            <p className="max-w-[15rem] text-right text-sm leading-relaxed text-creme/60">
              8 instrumentos · 7 professores · bandas de alunos tocando na cidade
            </p>
          </motion.div>
        </div>
      </div>

      {/* marquee: a grade da escola passando como letreiro */}
      <div className="marquee relative border-t border-white/12 py-4" aria-hidden>
        <div className="marquee-trilho flex w-max items-center gap-8 pr-8">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-lg font-bold text-creme/85">
              {item}
              <span className={`h-2 w-2 rounded-full ${i % 3 === 0 ? "bg-ambar" : i % 3 === 1 ? "bg-coral" : "bg-azul-claro"}`} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
