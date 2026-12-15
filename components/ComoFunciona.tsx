"use client";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck, Disc3, Users, Spotlight } from "lucide-react";
import Reveal, { TituloSecao } from "./Reveal";

const ETAPAS = [
  {
    icone: CalendarCheck, cor: "bg-ambar text-navy", numero: "01",
    nome: "Primeira aula grátis",
    texto: "Tu marcas pelo WhatsApp, conhece a escola e o professor e sente o instrumento — sem compromisso.",
  },
  {
    icone: Disc3, cor: "bg-azul text-white", numero: "02",
    nome: "Aula no teu repertório",
    texto: "Aulas práticas, voltadas pras músicas que tu queres aprender. Individual, em grupo, presencial ou online.",
  },
  {
    icone: Users, cor: "bg-coral text-white", numero: "03",
    nome: "Prática de banda",
    texto: "Modalidade nova de 2026: alunos tocando juntos, como banda de verdade — ensaio, arranjo e entrosamento.",
  },
  {
    icone: Spotlight, cor: "bg-navy text-ambar", numero: "04",
    nome: "Palco",
    texto: "Apresentações no auditório da escola ao longo do ano e o recital anual, com a família na plateia.",
  },
];

const MODALIDADES = ["Individual", "Em grupo", "Prática de banda", "Presencial", "Online"];

export default function ComoFunciona() {
  const reduce = useReducedMotion();
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-papel">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TituloSecao
          kicker="Como funciona"
          titulo={<>Do primeiro acorde <span className="font-acento font-semibold italic text-azul">ao show</span></>}
        />
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy/70">
            Ninguém começa tocando pra plateia. Na Arpejo o caminho sobe degrau
            a degrau — e cada degrau já é música de verdade.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPAS.map((e, i) => (
            <Reveal key={e.numero} delay={0.1 * i} className={i % 2 === 1 ? "lg:translate-y-10" : ""}>
              <motion.article
                whileHover={reduce ? undefined : { y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="h-full rounded-3xl bg-creme p-7 ring-1 ring-linha"
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${e.cor}`}>
                    <e.icone size={22} />
                  </span>
                  <span aria-hidden className="font-display text-4xl font-extrabold text-navy/12">
                    {e.numero}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.45rem] font-extrabold leading-tight tracking-tight">
                  {e.nome}
                </h3>
                <p className="mt-2.5 leading-relaxed text-navy/70">{e.texto}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center gap-2.5 lg:mt-24">
            <span className="mr-2 text-[12px] font-bold uppercase tracking-[0.24em] text-navy/45">
              Modalidades
            </span>
            {MODALIDADES.map((m, i) => (
              <motion.span
                key={m}
                whileHover={reduce ? undefined : { scale: 1.06, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                className={`cursor-default rounded-full px-4 py-2 text-sm font-bold ring-1 ${
                  i === 2
                    ? "bg-coral/15 text-[#b23c1e] ring-coral/30"
                    : "bg-creme text-navy ring-linha"
                }`}
              >
                {m}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
