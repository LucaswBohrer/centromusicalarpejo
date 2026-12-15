import type { Metadata } from "next";
import { Archivo, Bricolage_Grotesque, Fraunces } from "next/font/google";
import Watermark from "@/components/Watermark";
import "./globals.css";

// Fontes variáveis sem lista de weights: declarar weights/style específicos
// quebra o build do Turbopack na Vercel (next/font/google queries). A faixa
// variável completa cobre os pesos usados no CSS, sem mudar o visual.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["italic"],
});
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Centro Musical Arpejo — aulas de música em Dois Irmãos/RS",
  description:
    "Violão, guitarra, piano, teclado, canto, bateria, ukulele e contrabaixo em Dois Irmãos. Aulas individuais, em grupo e prática de banda, com auditório próprio. 1ª aula experimental grátis — da primeira nota ao palco.",
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  other: {
    copyright: "© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${fraunces.variable} ${archivo.variable}`}>
      <body>
        {children}
        <Watermark />
      </body>
    </html>
  );
}
