// Conteúdo 100% real — fonte: ~/workspace/prospeccao/arpejo/pesquisa.md (15/12/2026)
// Nada aqui foi inventado: sem preço, sem depoimento, sem musicalização infantil,
// sem gaita/acordeon (não é oferta atual evidenciada).

export const WHATSAPP = "5551990064458";
export const WHATSAPP_EXIBICAO = "(51) 99006-4458";
export const INSTAGRAM = "https://www.instagram.com/arpejoescola/";

export type Instrumento = {
  nome: string;
  naipe: string;
  professores: string;
  nota: string;
};

export const INSTRUMENTOS: Instrumento[] = [
  { nome: "Violão", naipe: "cordas", professores: "Mateus Mossmann e Jonas Martini", nota: "O instrumento que abriu a escola, em 2022 — e segue no centro da grade." },
  { nome: "Guitarra", naipe: "cordas", professores: "Wesley Peres Machado e Mateus Mossmann", nota: "Do repertório que o aluno quer tocar até a prática de banda." },
  { nome: "Piano", naipe: "teclas", professores: "Vítor e Prof. Pi (método Suzuki)", nota: "Dois professores, dois caminhos — inclusive o método Suzuki com o Prof. Pi." },
  { nome: "Teclado", naipe: "teclas", professores: "Vítor", nota: "Na fachada do centro musical e na grade: piano e teclado com o mesmo professor." },
  { nome: "Canto", naipe: "voz", professores: "Mariana Moraes", nota: "Técnica vocal com a Mariana, na casa desde 2026." },
  { nome: "Bateria", naipe: "percussão", professores: "Thiago André Rinker", nota: "Com o Thiago, desde janeiro de 2026 — e lugar garantido nas bandas de alunos." },
  { nome: "Ukulele", naipe: "cordas", professores: "Jonas Martini e Mateus Mossmann", nota: "Pequeno no tamanho, presente desde os primeiros anos da escola." },
  { nome: "Contrabaixo", naipe: "cordas", professores: "Mateus Mossmann", nota: "A base da banda — ensinado pelo fundador da Arpejo." },
];

export const PROFESSORES = [
  { nome: "Mateus Mossmann", papel: "diretor e fundador · violão, guitarra, ukulele e contrabaixo" },
  { nome: "Jonas Martini", papel: "violão e ukulele · formado em Música pela UFRGS" },
  { nome: "Vítor", papel: "piano e teclado" },
  { nome: "Wesley Peres Machado", papel: "guitarra" },
  { nome: "Prof. Pi", papel: "piano · método Suzuki · licenciando em Música no Instituto Ivoti" },
  { nome: "Mariana Moraes", papel: "canto e técnica vocal" },
  { nome: "Thiago André Rinker", papel: "bateria" },
];

export const FAQS = [
  {
    p: "A primeira aula é grátis mesmo?",
    r: "É. A escola convida para uma 1ª aula experimental grátis — é só marcar pelo WhatsApp (51) 99006-4458 e combinar instrumento e horário.",
  },
  {
    p: "Preciso ter instrumento próprio para começar?",
    r: "Isso a gente combina no agendamento pelo WhatsApp, conforme o instrumento que tu queres aprender. A escola também tem loja de instrumentos e acessórios no mesmo espaço.",
  },
  {
    p: "Tem idade mínima ou máxima?",
    r: "A Arpejo trabalha com todas as faixas etárias — já passaram pela escola alunos de 8 a 76 anos. Criança, jovem ou adulto: o repertório é o que o aluno quer aprender.",
  },
  {
    p: "As aulas são presenciais ou online?",
    r: "As duas coisas. Presencial no Centro de Dois Irmãos, em aulas individuais, em grupo e prática de banda — e também online.",
  },
  {
    p: "Quando as aulas voltam?",
    r: "A escola está em recesso e retorna às aulas em 11 de janeiro de 2027. Dá para já chamar no WhatsApp e deixar a primeira aula combinada.",
  },
];
