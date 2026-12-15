"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { AtSign, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { FAQS, INSTAGRAM, WHATSAPP, WHATSAPP_EXIBICAO } from "@/data/escola";
import { LOGO_ARPEJO } from "@/data/logo";
import Reveal, { Equalizador, TituloSecao } from "./Reveal";

export function Perguntas() {
  const [aberta, setAberta] = useState<number | null>(0);
  const reduce = useReducedMotion();
  return (
    <section id="perguntas" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TituloSecao
          kicker="Perguntas frequentes"
          titulo={<>Antes de <span className="font-acento font-semibold italic text-azul">apertar o play</span></>}
        />
        <div className="mt-12 grid max-w-4xl gap-3.5">
          {FAQS.map((f, i) => {
            const ativo = aberta === i;
            return (
              <Reveal key={f.p} delay={0.05 * i} y={16}>
                <div
                  className={`overflow-hidden rounded-3xl transition-colors duration-300 ${
                    ativo ? "bg-navy text-creme shadow-[0_18px_44px_rgba(26,27,57,0.3)]" : "bg-papel ring-1 ring-linha"
                  }`}
                >
                  <button
                    onClick={() => setAberta(ativo ? null : i)}
                    aria-expanded={ativo}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
                  >
                    <span className="font-display text-xl font-bold tracking-tight sm:text-[1.35rem]">{f.p}</span>
                    <span
                      aria-hidden
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 ${
                        ativo ? "rotate-45 bg-ambar text-navy" : "bg-creme text-navy ring-1 ring-linha"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {ativo && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl px-6 pb-6 leading-relaxed text-creme/80 sm:px-7">{f.r}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="luz-palco relative overflow-hidden text-creme">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={LOGO_ARPEJO}
                alt="Logo do Centro Musical Arpejo"
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl object-cover ring-1 ring-white/25"
              />
              <div>
                <p className="font-display text-2xl font-extrabold tracking-wide">ARPEJO</p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-creme/55">
                  centro musical
                </p>
              </div>
            </div>
            <p className="mt-6 font-acento text-2xl italic text-ambar">Da primeira nota ao palco.</p>
            <p className="mt-3 max-w-sm leading-relaxed text-creme/70">
              Aulas, prática de banda, auditório e loja de instrumentos em Dois
              Irmãos — desde 27 de junho de 2022.
            </p>
            <Equalizador className="mt-7" barras={12} altura={34} />
          </div>
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.24em] text-creme/50">Onde fica</h3>
            <p className="mt-4 flex items-start gap-2 leading-relaxed text-creme/90">
              <MapPin size={17} className="mt-1 shrink-0 text-ambar" />
              <span>
                Travessa Nicolau Osório Dilly, salas 04/05
                <span className="block">Centro · Dois Irmãos/RS</span>
              </span>
            </p>
            <p className="ml-6 mt-4 leading-relaxed text-creme/70">
              Seg a sex, 8h–21h · Sáb, 8h–18h
              <span className="block text-sm text-creme/50">
                confirmar no agendamento — retorno às aulas em 11/01/2027
              </span>
            </p>
          </div>
          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.24em] text-creme/50">Fala com a escola</h3>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Quero marcar minha 1ª aula experimental grátis na Arpejo.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block font-display text-[1.7rem] font-extrabold tracking-tight transition hover:text-ambar"
            >
              {WHATSAPP_EXIBICAO}
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-medium text-creme/80 transition hover:text-ambar"
            >
              <AtSign size={17} /> @arpejoescola
            </a>
            <a
              href="#agendar"
              className="mt-7 block rounded-full bg-ambar px-5 py-4 text-center font-bold text-navy shadow-[0_10px_36px_rgba(245,185,63,0.35)] transition hover:brightness-110"
            >
              Marcar a 1ª aula grátis
            </a>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none text-center font-display text-[19vw] font-extrabold leading-[0.8] tracking-tight text-white/6 lg:text-[11rem]"
        >
          ARPEJO
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm text-creme/55">
          <p>Centro Musical Arpejo · Dois Irmãos/RS</p>
          {/* Selo da marca d'água — ver README (mapa de remoção) */}
          <p>© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato</p>
        </div>
      </div>
    </footer>
  );
}
