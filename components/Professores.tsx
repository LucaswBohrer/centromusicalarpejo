"use client";
import { motion, useReducedMotion } from "motion/react";
import { PROFESSORES } from "@/data/escola";
import Reveal, { TituloSecao } from "./Reveal";

const CORES = ["bg-ambar", "bg-azul", "bg-coral", "bg-ouro"];

function iniciais(nome: string) {
  const limpo = nome.replace(/^Prof\.\s*/, "");
  const partes = limpo.split(" ");
  return (partes[0][0] + (partes[1]?.[0] ?? "")).toUpperCase();
}

export default function Professores() {
  const reduce = useReducedMotion();
  return (
    <section id="professores" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TituloSecao
          kicker="Quem ensina"
          titulo={<>Sete professores, <span className="font-acento font-semibold italic text-azul">uma banda só</span></>}
        />
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy/70">
            Do fundador Mateus, que abriu a escola em 2022, a quem chegou em
            2026 para o canto e a bateria.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSORES.map((p, i) => (
            <Reveal key={p.nome} delay={0.05 * (i % 3)} y={18}>
              <motion.article
                whileHover={reduce ? undefined : { y: -5, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
                transition={{ type: "spring", stiffness: 340, damping: 22 }}
                className="flex h-full items-start gap-4 rounded-3xl bg-papel p-6 shadow-[0_4px_24px_rgba(26,27,57,0.07)] ring-1 ring-linha"
              >
                <span
                  aria-hidden
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-extrabold ${
                    CORES[i % CORES.length] === "bg-ambar" ? "bg-ambar text-navy" : `${CORES[i % CORES.length]} text-white`
                  }`}
                >
                  {iniciais(p.nome)}
                </span>
                <div>
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight">{p.nome}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-navy/65">{p.papel}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
          <Reveal delay={0.1} y={18}>
            <div className="flex h-full min-h-28 items-center rounded-3xl border-2 border-dashed border-linha px-6 py-5 text-[15px] italic leading-relaxed text-navy/50">
              Espaço para as fotos dos professores, com autorização da escola.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
