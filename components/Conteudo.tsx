"use client";
import { useState } from "react";
import Header from "./Header";
import Abertura from "./Abertura";
import Instrumentos from "./Instrumentos";
import ComoFunciona from "./ComoFunciona";
import Palco from "./Palco";
import Professores from "./Professores";
import Agendamento, { type Pedido } from "./Agendamento";
import { Perguntas, Rodape } from "./Final";

export default function Conteudo() {
  const [pedido, setPedido] = useState<Pedido>({
    instrumento: "", idade: "", nivel: "", periodo: "", nome: "",
  });
  return (
    <>
      <Header />
      <main>
        <Abertura />
        <Instrumentos onEscolher={(nome) => setPedido((p) => ({ ...p, instrumento: nome }))} />
        <ComoFunciona />
        <Palco />
        <Professores />
        <Agendamento pedido={pedido} setPedido={setPedido} />
        <Perguntas />
      </main>
      <Rodape />
    </>
  );
}
