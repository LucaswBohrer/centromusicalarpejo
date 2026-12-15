"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { INSTRUMENTOS } from "@/data/escola";
import Reveal, { TituloSecao } from "./Reveal";

const COR_NAIPE: Record<string, { barra: string; selo: string; texto: string }> = {
  cordas: { barra: "bg-ambar", selo: "bg-ambar/20 text-[#8a5d07]", texto: "text-[#8a5d07]" },
  teclas: { barra: "bg-azul", selo: "bg-azul/12 text-azul", texto: "text-azul" },
  voz: { barra: "bg-coral", selo: "bg-coral/15 text-[#b23c1e]", texto: "text-[#b23c1e]" },
  "percussão": { barra: "bg-ouro", selo: "bg-ouro/20 text-[#7a5c2e]", texto: "text-[#7a5c2e]" },
};

export default function Instrumentos({ onEscolher }: { onEscolher: (nome: string) => void }) {
  const [ativo, setAtivo] = useState<string>("Violão");
  const reduce = useReducedMotion();
  const selecionado = INSTRUMENTOS.find((i) => i.nome === ativo) ?? INSTRUMENTOS[0];
  const cor = COR_NAIPE[selecionado.naipe];

  return (
    <section id="instrumentos" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TituloSecao
          kicker="A grade da escola"
          titulo={<>Qual som é <span className="font-acento font-semibold italic text-azul">o teu?</span></>}
        />
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy/70">
            Oito instrumentos na grade atual. Toca em um pra ver quem ensina —
            e já deixar ele escolhido na primeira aula grátis.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTRUMENTOS.map((inst, i) => {
            const selecionadoCard = ativo === inst.nome;
            const c = COR_NAIPE[inst.naipe];
            return (
              <Reveal key={inst.nome} delay={0.05 * (i % 4)} y={18}>
                <motion.button
                  type="button"
                  onClick={() => setAtivo(inst.nome)}
                  aria-pressed={selecionadoCard}
                  whileHover={reduce ? undefined : { y: -5 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className={`group relative w-full overflow-hidden rounded-3xl p-6 text-left transition-colors duration-300 ${
                    selecionadoCard
                      ? "bg-navy text-creme shadow-[0_18px_44px_rgba(26,27,57,0.35)]"
                      : "bg-papel text-navy shadow-[0_4px_24px_rgba(26,27,57,0.07)] ring-1 ring-linha hover:shadow-[0_14px_36px_rgba(26,27,57,0.14)]"
                  }`}
                >
                  <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${c.barra}`} />
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${
                      selecionadoCard ? "bg-white/12 text-creme" : c.selo
                    }`}
                  >
                    {inst.naipe}
                  </span>
                  <span className="mt-4 block font-display text-[1.85rem] font-extrabold leading-none tracking-tight">
                    {inst.nome}
                  </span>
                  <span className={`mt-3 flex items-end gap-1 ${selecionadoCard ? "opacity-100" : "opacity-35 group-hover:opacity-80"} transition-opacity`} aria-hidden>
                    {[0.5, 0.9, 0.65, 1, 0.55].map((h, j) => (
                      <motion.span
                        key={j}
                        className={`w-1 origin-bottom rounded-full ${c.barra}`}
                        style={{ height: 22 }}
                        animate={
                          reduce || !selecionadoCard
                            ? { scaleY: h }
                            : { scaleY: [h, 0.3, h * 0.75, h] }
                        }
                        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut", delay: j * 0.1 }}
                      />
                    ))}
                  </span>
                </motion.button>
              </Reveal>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selecionado.nome}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid items-center gap-6 rounded-3xl bg-papel p-7 shadow-[0_4px_24px_rgba(26,27,57,0.07)] ring-1 ring-linha sm:p-9 lg:grid-cols-[1.5fr_1fr_auto]"
          >
            <div>
              <p className={`text-[12px] font-bold uppercase tracking-[0.24em] ${cor.texto}`}>
                {selecionado.nome} · {selecionado.naipe}
              </p>
              <p className="mt-2.5 text-xl leading-relaxed text-navy/85">{selecionado.nota}</p>
            </div>
            <p className="leading-relaxed">
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-navy/45">Quem ensina</span>
              <span className="mt-1 block font-display text-lg font-bold">{selecionado.professores}</span>
            </p>
            <motion.a
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              href="#agendar"
              onClick={() => onEscolher(selecionado.nome)}
              className="inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-azul px-6 py-4 font-bold text-white shadow-[0_10px_30px_rgba(79,83,207,0.35)] lg:justify-self-end"
            >
              Quero {selecionado.nome.toLowerCase()} <ArrowRight size={17} />
            </motion.a>
          </motion.div>
        </AnimatePresence>

        <Reveal>
          <p className="mt-6 text-[15px] text-navy/55">
            Não achou o teu? Chama no WhatsApp e pergunta — a grade cresce junto com a escola.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
