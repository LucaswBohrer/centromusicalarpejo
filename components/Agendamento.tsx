"use client";
import { motion, useReducedMotion } from "motion/react";
import { Check, MessageCircle } from "lucide-react";
import { INSTRUMENTOS, WHATSAPP } from "@/data/escola";
import Reveal, { TituloSecao } from "./Reveal";

export type Pedido = {
  instrumento: string;
  idade: string;
  nivel: string;
  periodo: string;
  nome: string;
};

const IDADES = ["Até 12 anos", "13 a 17 anos", "18 a 59 anos", "60 anos ou mais"];
const NIVEIS = ["Nunca toquei", "Já toco um pouco", "Já estudo / já toquei em banda"];
const PERIODOS = [
  "Segunda a sexta — manhã",
  "Segunda a sexta — tarde",
  "Segunda a sexta — noite",
  "Sábado — manhã",
  "Sábado — tarde",
];

function Grupo({
  numero, rotulo, opcoes, valor, onChange,
}: {
  numero: string; rotulo: string; opcoes: string[]; valor: string; onChange: (v: string) => void;
}) {
  const reduce = useReducedMotion();
  return (
    <fieldset>
      <legend className="flex items-center gap-2.5 text-[15px] font-bold">
        <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-navy font-display text-[13px] font-extrabold text-ambar">
          {numero}
        </span>
        {rotulo}
      </legend>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {opcoes.map((o) => {
          const ativo = valor === o;
          return (
            <motion.button
              key={o}
              type="button"
              aria-pressed={ativo}
              onClick={() => onChange(o)}
              whileHover={reduce ? undefined : { scale: 1.04 }}
              whileTap={reduce ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4.5 py-2.5 text-[15px] font-semibold transition-colors duration-200 ${
                ativo
                  ? "bg-azul text-white shadow-[0_8px_24px_rgba(79,83,207,0.4)]"
                  : "bg-papel text-navy ring-1 ring-linha hover:ring-azul/50"
              }`}
            >
              {ativo && <Check size={15} strokeWidth={3} />}
              {o}
            </motion.button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Agendamento({
  pedido, setPedido,
}: {
  pedido: Pedido;
  setPedido: (p: Pedido) => void;
}) {
  const reduce = useReducedMotion();
  const completo = Boolean(pedido.instrumento && pedido.idade && pedido.nivel && pedido.periodo);
  const mensagem = [
    "Olá! Quero marcar minha 1ª aula experimental grátis na Arpejo.",
    pedido.nome.trim() ? `Meu nome é ${pedido.nome.trim()}.` : null,
    pedido.instrumento ? `Instrumento: ${pedido.instrumento}.` : null,
    pedido.idade ? `Idade: ${pedido.idade.toLowerCase()}.` : null,
    pedido.nivel ? `Nível: ${pedido.nivel.toLowerCase()}.` : null,
    pedido.periodo ? `Prefiro: ${pedido.periodo.toLowerCase()}.` : null,
    "Podem me passar os horários disponíveis? Obrigado!",
  ].filter(Boolean).join(" ");
  const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

  return (
    <section id="agendar" className="scroll-mt-20 bg-papel">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <TituloSecao
          kicker="Primeira aula grátis"
          titulo={<>Monta teu pedido, <span className="font-acento font-semibold italic text-azul">a gente afina o resto</span></>}
        />
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy/70">
            Escolhe aqui embaixo e a mensagem chega pronta no WhatsApp da
            escola. As aulas retornam em{" "}
            <strong className="text-azul">11/01/2027</strong> — já dá pra deixar combinado.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="space-y-9">
            <Grupo
              numero="1" rotulo="Instrumento"
              opcoes={INSTRUMENTOS.map((i) => i.nome)}
              valor={pedido.instrumento}
              onChange={(v) => setPedido({ ...pedido, instrumento: v })}
            />
            <Grupo numero="2" rotulo="Idade de quem vai tocar" opcoes={IDADES} valor={pedido.idade}
              onChange={(v) => setPedido({ ...pedido, idade: v })} />
            <Grupo numero="3" rotulo="Nível hoje" opcoes={NIVEIS} valor={pedido.nivel}
              onChange={(v) => setPedido({ ...pedido, nivel: v })} />
            <Grupo numero="4" rotulo="Dia e período preferidos" opcoes={PERIODOS} valor={pedido.periodo}
              onChange={(v) => setPedido({ ...pedido, periodo: v })} />
            <div>
              <label htmlFor="nome" className="flex items-center gap-2.5 text-[15px] font-bold">
                <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-navy font-display text-[13px] font-extrabold text-ambar">5</span>
                Teu nome <span className="font-medium text-navy/45">(opcional)</span>
              </label>
              <input
                id="nome"
                value={pedido.nome}
                onChange={(e) => setPedido({ ...pedido, nome: e.target.value })}
                placeholder="Como a escola pode te chamar?"
                className="mt-3.5 w-full max-w-md rounded-2xl bg-creme px-5 py-3.5 ring-1 ring-linha outline-none transition placeholder:text-navy/40 focus:ring-2 focus:ring-azul"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="luz-palco rounded-[2rem] p-7 text-creme shadow-[0_24px_60px_rgba(13,13,32,0.35)] sm:p-8 lg:sticky lg:top-24">
              <p className="font-acento text-xl italic text-ambar">tua mensagem</p>
              <div className="mt-4 rounded-3xl rounded-tl-md bg-white/10 p-5 ring-1 ring-white/12">
                <p data-testid="mensagem-preview" className="min-h-28 leading-relaxed text-creme/90">
                  {completo || pedido.instrumento
                    ? mensagem
                    : "Escolhe instrumento, idade, nível e período — a mensagem se monta sozinha aqui."}
                </p>
              </div>
              <motion.a
                whileHover={reduce || !completo ? undefined : { scale: 1.03 }}
                whileTap={reduce || !completo ? undefined : { scale: 0.97 }}
                href={completo ? link : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!completo}
                data-testid="enviar-whatsapp"
                className={`mt-6 flex items-center justify-center gap-2 rounded-full px-6 py-4 font-bold transition ${
                  completo
                    ? "bg-ambar text-navy shadow-[0_10px_36px_rgba(245,185,63,0.4)]"
                    : "pointer-events-none bg-white/15 text-creme/50"
                }`}
              >
                <MessageCircle size={19} /> Enviar pelo WhatsApp
              </motion.a>
              <p className="mt-4 text-sm leading-relaxed text-creme/60">
                O horário exato a escola confirma no agendamento, conforme a
                grade do professor. Valores a escola passa direto na conversa —
                sem preço escondido aqui.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
