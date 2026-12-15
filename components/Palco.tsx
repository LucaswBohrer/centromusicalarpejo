"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Reveal, { Equalizador, TituloSecao } from "./Reveal";

const NUMEROS = [
  { valor: 2022, rotulo: "ano em que a escola abriu", formato: (v: number) => String(Math.round(v)) },
  { valor: 8, rotulo: "instrumentos na grade", formato: (v: number) => String(Math.round(v)) },
  { valor: 76, rotulo: "idade da aluna mais velha já evidenciada — a mais nova tinha 8", formato: (v: number) => String(Math.round(v)) },
  { valor: 2, rotulo: "bandas de alunos no Natal dos Anjos 2026", formato: (v: number) => String(Math.round(v)) },
];

const FATOS = [
  {
    titulo: "Bandas de alunos no Natal dos Anjos",
    texto: "Em dezembro de 2026, Knot Slap e Chuveiro Quase Elétrico — bandas formadas por alunos — tocaram na programação do Natal dos Anjos, em Dois Irmãos.",
    cor: "text-ambar",
  },
  {
    titulo: "Auditório próprio",
    texto: "Apresentações de alunos ao longo de 2026, da 1ª à 5ª, separadas por instrumento — no palco da própria escola.",
    cor: "text-azul-claro",
  },
  {
    titulo: "Recital anual",
    texto: "O recital de 2026 foi em 29 de novembro, no CPP de Dois Irmãos, com patrocinadores e as famílias na plateia.",
    cor: "text-coral",
  },
  {
    titulo: "Workshops e loja",
    texto: "Em 2026 rolaram workshops de luthieria, guitarra e bossa nova — e o centro musical ganhou loja de instrumentos e acessórios.",
    cor: "text-ouro",
  },
];

function Contador({ valor, formato }: { valor: number; formato: (v: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const emVista = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduce = useReducedMotion();
  const [atual, setAtual] = useState(reduce ? valor : 0);

  useEffect(() => {
    if (!emVista) return;
    let raf = 0;
    const inicio = performance.now();
    const duracao = reduce ? 0 : 1400;
    const passo = (agora: number) => {
      const t = duracao === 0 ? 1 : Math.min((agora - inicio) / duracao, 1);
      const suavizado = 1 - Math.pow(1 - t, 3);
      setAtual(valor * suavizado);
      if (t < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [emVista, valor, reduce]);

  return <span ref={ref}>{formato(atual)}</span>;
}

export default function Palco() {
  return (
    <section id="palco" className="luz-palco-2 scroll-mt-20 text-creme">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <TituloSecao
            escuro
            kicker="O palco é de verdade"
            titulo={<>Aluno da Arpejo <span className="font-acento font-semibold italic text-ambar">toca pra público</span></>}
          />
          <Reveal delay={0.15}>
            <Equalizador barras={12} altura={40} />
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-creme/75">
            Em 2026 a escola virou Centro Musical: auditório com palco, sala de
            aulas em grupo e loja. O bordão não é enfeite — é o destino de quem entra.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {NUMEROS.map((n, i) => (
            <Reveal key={n.rotulo} delay={0.08 * i}>
              <p className="font-display text-6xl font-extrabold tracking-tight text-ambar sm:text-7xl">
                <Contador valor={n.valor} formato={n.formato} />
              </p>
              <p className="mt-2 max-w-[13rem] leading-snug text-creme/65">{n.rotulo}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {FATOS.map((f, i) => (
            <Reveal key={f.titulo} delay={0.06 * i}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="h-full rounded-3xl bg-white/6 p-7 ring-1 ring-white/12 backdrop-blur-sm"
              >
                <h3 className={`font-display text-[1.4rem] font-extrabold leading-tight tracking-tight ${f.cor}`}>
                  {f.titulo}
                </h3>
                <p className="mt-2.5 leading-relaxed text-creme/75">{f.texto}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex min-h-36 items-center justify-center rounded-3xl border-2 border-dashed border-white/25 px-6 py-9 text-center">
            <p className="max-w-md text-[15px] italic leading-relaxed text-creme/55">
              Espaço para a foto do auditório e das bandas de alunos — material
              real da escola, com autorização. Nenhuma foto de outra escola aqui.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
