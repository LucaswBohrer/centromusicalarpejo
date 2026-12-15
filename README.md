# Centro Musical Arpejo — conceito v2 (repo: centromusicalarpejo)

Site vivo conceito, layout v2 aprovado pelo Lucas em 15/12/2026.
Escola ainda não contatada. Conteúdo real conforme `../pesquisa.md` (15/12/2026).

## Rodar
npm install && npm run dev   (build: npm run build)

## Identidade v2 — "palco aceso" (refação da v1 "a pauta", rejeitada)
Energia de escola de música de verdade: navy profundo com luz de palco
(âmbar + azul vivo), creme quente no lugar do branco frio, tipografia
grande de cartaz (Bricolage Grotesque) com acentos itálicos (Fraunces).
Dinamismo: equalizador vivo, marquee da grade, palavras do hero subindo
em ritmo, cards de instrumento que respondem ao toque com equalizador
próprio, jornada com degraus desencontrados, contadores animados,
professores com monograma colorido, agendamento com chips elásticos e
prévia da mensagem em cartão de palco, FAQ que acende em navy.
Sem pauta, sem linhas atravessando, sem marcações de andamento.

## Paleta (@jorgedaweb, proporção áurea)
Principal da marca: navy #1A1B39 (H 238,1° S 54,4% V 22,4%).
- claro S 61,8% V 81% → #4F53CF (azul vivo da marca — energia)
- escuro V×0,382 → #0A0A16 (fundo profundo)
- destaque H−137,5° V 95% → verde-lima — DESVIO DOCUMENTADO: destruiria
  a identidade navy/dourado; não usado. Destaque = dourado real do logo
  #C19D5B aceso como luz de palco (mesmo matiz, V 95% → âmbar #F5B93F)
  + azul vivo + coral pontual. Conta completa em app/globals.css.

## Marca d'água — mapa de remoção (só após contrato)
1. components/Watermark.tsx + uso em app/layout.tsx (canvas + console)
2. Selo no rodapé: components/Final.tsx (Rodape)
3. Meta author/creator/copyright: app/layout.tsx
4. Este README + arquivo LICENSE
