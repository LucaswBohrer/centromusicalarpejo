"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WHATSAPP } from "@/data/escola";
import { LOGO_ARPEJO } from "@/data/logo";

const LINKS = [
  { href: "#instrumentos", rotulo: "Instrumentos" },
  { href: "#como-funciona", rotulo: "Como funciona" },
  { href: "#palco", rotulo: "O palco" },
  { href: "#professores", rotulo: "Professores" },
  { href: "#perguntas", rotulo: "Perguntas" },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        rolou || aberto
          ? "bg-navy/92 shadow-[0_10px_40px_rgba(13,13,32,0.35)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src={LOGO_ARPEJO}
            alt="Logo do Centro Musical Arpejo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-xl object-cover ring-1 ring-white/25"
          />
          <span className="leading-none text-creme">
            <span className="block font-display text-xl font-extrabold tracking-wide">ARPEJO</span>
            <span className="mt-1 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-creme/60">
              centro musical · dois irmãos
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-[15px] font-medium lg:flex" aria-label="Seções">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-creme/80 transition hover:text-ambar">
              {l.rotulo}
            </a>
          ))}
          <motion.a
            whileHover={reduce ? undefined : { scale: 1.04 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            href="#agendar"
            className="rounded-full bg-ambar px-5 py-2.5 font-bold text-navy shadow-[0_6px_24px_rgba(245,185,63,0.35)]"
          >
            1ª aula grátis
          </motion.a>
        </nav>
        <button
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="grid h-11 w-11 place-items-center rounded-full text-creme ring-1 ring-white/25 lg:hidden"
        >
          {aberto ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {aberto && (
          <motion.nav
            aria-label="Seções (celular)"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <div className="px-5 pb-6 pt-2">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setAberto(false)}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="block py-3 font-display text-[1.7rem] font-bold text-creme"
                >
                  {l.rotulo}
                </motion.a>
              ))}
              <a
                href="#agendar"
                onClick={() => setAberto(false)}
                className="mt-4 block rounded-full bg-ambar px-5 py-4 text-center font-bold text-navy"
              >
                Marcar a 1ª aula grátis
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Quero marcar minha 1ª aula experimental grátis na Arpejo.")}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-center text-sm font-medium text-creme/70"
              >
                ou chama direto no WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
