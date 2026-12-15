"use client";
import { useEffect, useRef } from "react";

/* Marca d'água em camadas — conceito Lucas Bohrer (ver README: mapa de remoção). */
export default function Watermark() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    console.log(
      "%c© 2026 Lucas Bohrer — esboço conceito. Uso comercial somente mediante contrato.",
      "font-weight:bold"
    );
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.save();
      ctx.translate(window.innerWidth / 2, window.innerHeight / 2);
      ctx.rotate((-24 * Math.PI) / 180);
      ctx.font = "600 15px Archivo, sans-serif";
      ctx.fillStyle = "rgba(26,27,57,0.04)";
      ctx.textAlign = "center";
      const texto = "CONCEITO · LUCAS BOHRER · ";
      for (let y = -window.innerHeight; y < window.innerHeight; y += 190) {
        for (let x = -window.innerWidth; x < window.innerWidth; x += 420) {
          ctx.fillText(texto, x, y);
        }
      }
      ctx.restore();
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
    />
  );
}
