# Briefing — Landing page de Raimundo Evilásio Lima dos Santos (OAB/AC 7374)

Você vai construir uma landing page de uma página só para um advogado. Leia tudo antes de começar.
Tudo o que está em "Conteúdo" é texto final aprovado: use exatamente, sem inventar fatos, números, depoimentos ou títulos.

---

## 1. Entrega técnica

- Site estático, sem build: `index.html`, `css/style.css`, `js/main.js`, imagens em `img/` (já estão na pasta).
- Bibliotecas por CDN, versões fixas: GSAP 3 + ScrollTrigger (cdnjs.cloudflare.com) e Lenis (cdn.jsdelivr.net/npm/lenis). Nada de framework.
- Fontes Google: **Bodoni Moda** (títulos, com itálico, pesos 400–600, opsz) e **Hanken Grotesk** (texto, 400/500/600).
- Para testar: `npx serve .` (ou `python -m http.server`).
- Responsivo de 360px a 1920px. Foco de teclado visível. Alt em todas as imagens. Contraste AA.
- `prefers-reduced-motion: reduce` → desliga Lenis e todas as animações; tudo aparece no estado final.
- Sem JS a página tem que ser legível (conteúdo no HTML, animação só melhora).

## 2. Regras da OAB (obrigatórias — Código de Ética e Disciplina + Provimento 205/2021)

A publicidade de advogado tem que ser **informativa, discreta e sóbria**. Motion é permitido; o que não pode é o *conteúdo* virar propaganda.

- Nome completo e "OAB/AC 7374" visíveis (topo e rodapé).
- PROIBIDO: preços, honorários, "consulta grátis", descontos, formas de pagamento.
- PROIBIDO: promessa de resultado ("garantimos", "ganhe sua causa"), casos concretos, números de processos ganhos, depoimentos/avaliações de clientes.
- PROIBIDO: "especialista" (ele não tem título de especialista em Direito). Usar "atuação" / "atua em".
- PROIBIDO: autoelogio e comparação ("o melhor", "referência", "líder"), linguagem de venda ("não perca", "resolva já", "garanta"), urgência, contadores, pop-ups.
- PROIBIDO: logotipo ou símbolos oficiais da OAB (não desenhar balança com o logo da OAB, não usar o brasão). Balança da justiça genérica pode, com moderação.
- PROIBIDO: ostentação e falar de estrutura/tamanho do escritório.
- PROIBIDO: mencionar o cargo público atual dele (não citar Secretaria da Fazenda, Defensoria, nem "Gestor de Políticas Públicas"). O Provimento veda divulgar a advocacia junto com outra atividade, salvo magistério.
- CTAs neutros: "Conversar pelo WhatsApp", "Enviar e-mail", "Agendar atendimento". Nunca "Contrate".
- Rodapé com a frase: "Conteúdo de caráter informativo, conforme o Código de Ética e Disciplina da OAB e o Provimento 205/2021."

## 3. Direção visual

**Referências do cliente** (o que tirar de cada uma):
- Social Impact Capital / toile azul: ilustração em **gravura de linhas** (traço de buril) emoldurando o conteúdo; wordmark empilhado e grande no rodapé; título serifado centralizado de alto contraste.
- Valence & Co (site jurídico): estrutura — título serifado com palavras em *itálico*, lista de áreas em duas colunas com setas, faixas escuras de cor cheia, estátua/gravura ao lado do texto, muito respiro.
- casamomo.at: hover de texto que "rola" (a palavra sobe e uma cópia entra por baixo), revelação de títulos linha a linha por máscara, faixa de imagens/texto em loop infinito.
- deltacafes.com: tipografia editorial grande alternando normal e *itálico*, seções contando uma história no tempo.
- grail-app.com: interações suaves, scroll macio, microinterações.

**Paleta (definida pelo cliente)**
| token | hex | uso |
|---|---|---|
| `--vinho` | `#410510` | cor dominante: faixas cheias, títulos, gravuras |
| `--oliva` | `#747329` | cor de apoio: detalhes, linhas, ornamentos, hover |
| `--papel` | `#EEEBE3` | fundo claro principal |
| `--papel-2` | `#E3E0D2` | fundo alternativo (leve tom oliva) |
| `--tinta` | `#1E0A0D` | texto sobre papel |
| `--vinho-claro` | `#6B1A26` | hover sobre vinho |
Texto sobre vinho: `--papel`. Texto oliva só em tamanhos ≥ 18px (contraste).

**Tipografia**: Bodoni Moda nos títulos, grandes (hero 72–120px desktop, `clamp`), line-height ~1.0, com itálico nas palavras marcadas com *asterisco* no conteúdo abaixo. Hanken Grotesk no texto, 17px, linhas de até 68 caracteres. Rótulos em caixa normal (nada de CAPS espaçado).

**Gravuras**: em `img/` há versões em gravura de linhas (cor vinho, fundo transparente) de cada foto: `gravura-escritorio.webp`, `gravura-retrato.webp`, `gravura-sentado.webp`, e as fotos reais `foto-*.webp`. A ideia central do site é **a gravura virando foto**.

**Ornamentos SVG (desenhe inline)**: ramos de **seringueira** (folha trifoliada — três folíolos elípticos saindo de um pecíolo longo) em traço fino, linhas de rio sinuosas (o Juruá), em `--oliva`/`--vinho`, `stroke-width` 1–1.5, sem preenchimento. Eles emolduram o hero e aparecem em cantos de seções, no espírito das gravuras toile da referência. Ele nasceu num seringal — é a assinatura visual do site.

## 4. Estrutura e conteúdo (texto final)

### 4.1 Cabeçalho (fixo, fica translúcido com blur ao rolar; some ao rolar pra baixo, volta ao rolar pra cima)
- Wordmark empilhado em Bodoni: "Evilásio" / "Santos" + pequeno "Advocacia · OAB/AC 7374".
- Links (com hover de texto que rola): Áreas · Atendimento · Trajetória · Contato
- Botão: "WhatsApp" → https://wa.me/5568999587701
- Mobile: botão "Menu" abre overlay vinho em tela cheia, links grandes em Bodoni entrando um a um.

### 4.2 Hero
- Pequeno: "Advogado · OAB/AC 7374"
- H1 (4 linhas, cada uma numa máscara): "Raimundo" / "*Evilásio*" / "Lima dos" / "*Santos*"
- Texto: "Atendimento online em Direito de Família e Sucessões, Direito Previdenciário e Direito do Consumidor."
- Botões: "Conversar pelo WhatsApp" (cheio, vinho) e "Enviar e-mail" (contorno) → mailto:evilasiosantos.adv@gmail.com
- Imagem: moldura em arco (topo arredondado) com `gravura-escritorio.webp` por cima de `foto-escritorio.webp`. Ramos de seringueira SVG em volta do arco.
- Indicador de rolagem discreto (seta ↓ com linha que pulsa).

### 4.3 Faixa em loop (fundo vinho, texto papel, Bodoni itálico grande)
"Direito de Família e Sucessões ✦ Direito Previdenciário ✦ Direito do Consumidor ✦ Atendimento online ✦" (repete)

### 4.4 Áreas de atuação  (id="areas")
- Título: "Áreas de *atuação*"
- Apoio: "Orientação jurídica e acompanhamento de processos, na via judicial e extrajudicial."
- Lista estilo Valence (coluna da direita, itens separados por linha, seta ↗ à direita). Cada item é um acordeão (botão acessível, `aria-expanded`) que abre os assuntos:
  1. **Direito de Família e Sucessões** — "Questões da família, do fim de uma relação e da divisão de bens após um falecimento." Assuntos: Divórcio e dissolução de união estável · Pensão alimentícia, guarda e convivência · Inventário e partilha de bens · Testamento e planejamento sucessório
  2. **Direito Previdenciário** — "Pedidos e revisões de benefícios junto ao INSS, na via administrativa ou judicial." Assuntos: Aposentadorias, inclusive rural · Auxílio por incapacidade e BPC/LOAS · Pensão por morte · Revisão e recurso de benefício negado
  3. **Direito do Consumidor** — "Problemas na relação com empresas, bancos e prestadores de serviço." Assuntos: Cobranças e descontos indevidos · Negativação indevida do nome · Produtos com defeito e serviços não prestados · Contratos bancários e empréstimos
- Coluna da esquerda: `gravura-retrato.webp` com ramos de seringueira.

### 4.5 Frase em destaque (fundo vinho, tela quase cheia)
"Atendimento por *videochamada*, de onde você estiver, com documentos enviados pelo celular."

### 4.6 Como funciona o atendimento  (id="atendimento")
- Título: "Como funciona o atendimento *online*"
- 4 passos (é uma sequência real, pode numerar):
  1. Primeiro contato — "Você envia uma mensagem pelo WhatsApp ou e-mail e agenda um horário."
  2. Conversa por vídeo — "Na videochamada, você explica a situação e tira suas dúvidas."
  3. Documentos — "Os documentos são enviados por foto ou arquivo, pelo celular."
  4. Acompanhamento — "Você recebe notícias do andamento do seu caso pelos mesmos canais."

### 4.7 Trajetória  (id="trajetoria")
- Título: "Do Seringal Boa Fé ao *Direito*"
- Texto: "Raimundo Evilásio nasceu no Seringal Boa Fé, em Ipixuna, no Amazonas, e vive no Acre desde 1982. Antes da advocacia, foi professor e conselheiro tutelar. Hoje atua na defesa de direitos individuais nas áreas de família e sucessões, previdência e consumo."
- Linha do tempo (ano grande em Bodoni + texto curto):
  - 1976 — Nasce no Seringal Boa Fé, em Ipixuna (AM), o segundo de sete irmãos.
  - 1982 — A família se muda para Cruzeiro do Sul, no Acre.
  - 1990 — Entra para o Seminário Diocesano, onde estuda por nove anos, até a Filosofia.
  - 1998 — Começa a lecionar. Foi professor até 2006.
  - 2000 — Cursa Letras/Vernáculo na UFAC, até 2004.
  - 2003 — Integra a primeira turma do Conselho Tutelar de Cruzeiro do Sul, até 2004.
  - 2015 — Recebe o título de cidadão cruzeirense.
  - Hoje — Advogado inscrito na OAB/AC sob o nº 7374.
- Formação (lista simples ao lado): Direito · Letras/Vernáculo — UFAC · Pós-graduação em Estudos Linguísticos e Literários — UFAC · Pós-graduação em PROEJA — IFAM · Pós-graduação em Gestão em Educação Profissional — IFPR
- Imagem: `foto-sentado.webp` com a "lente de gravura" (ver motion).
- Linha final: "Casado, pai de dois filhos, morador de Cruzeiro do Sul."

### 4.8 Contato  (id="contato") — fundo vinho
- Título grande: "Agende um *atendimento*"
- "O atendimento é feito online. Use um dos canais abaixo."
- WhatsApp: (68) 99958-7701 → https://wa.me/5568999587701
- E-mail: evilasiosantos.adv@gmail.com (botão "Copiar e-mail" que mostra "E-mail copiado" por 2s)
- Endereço textual: "Atendimento online · Cruzeiro do Sul, Acre"

### 4.9 Rodapé (vinho mais escuro ou oliva)
- Wordmark gigante empilhado em Bodoni, ocupando a largura: "EVILÁSIO" / "SANTOS" (letras sobem uma a uma ao entrar na tela) — como o rodapé da Social Impact Capital.
- "Raimundo Evilásio Lima dos Santos · Advogado · OAB/AC 7374"
- A frase obrigatória da seção 2.
- Links: WhatsApp, E-mail, voltar ao topo.

## 5. Motion (bastante, mas elegante — nada pisca, nada chacoalha)

Curva padrão: `power3.out` / `expo.out`, durações 0.8–1.4s. Nada em loop infinito chamativo além da faixa 4.3.

1. **Scroll suave** com Lenis, sincronizado com ScrollTrigger.
2. **Carregamento do hero** (uma sequência orquestrada, ~2.2s):
   a. ramos de seringueira se desenham (stroke-dashoffset);
   b. linhas do H1 sobem de dentro da máscara, uma após a outra (stagger 0.12);
   c. a **gravura** aparece de cima pra baixo (clip-path inset) dentro do arco;
   d. a **foto real** surge por baixo da gravura com fade + leve scale 1.08→1, enquanto a gravura se dissolve;
   e. texto, botões e cabeçalho entram por último.
3. **Hover de texto que rola** (Casa Momo) nos links do menu e nos botões: duas camadas de texto, a de cima sobe e sai, a de baixo entra.
4. **Botões magnéticos** sutis (deslocamento máx. 6px seguindo o cursor) — só desktop com mouse.
5. **Faixa em loop**: marquee horizontal infinito; velocidade e direção reagem à velocidade da rolagem (ScrollTrigger velocity), pausa no hover.
6. **Títulos de seção**: revelação linha a linha por máscara ao entrar na viewport.
7. **Acordeão das áreas**: altura animada, seta gira 45°, assuntos entram em stagger; linha separadora se desenha da esquerda pra direita ao entrar na tela.
8. **Frase em destaque 4.5**: palavras vão de opacidade 0.2 a 1 conforme o scroll (scrub), as em itálico ganham cor oliva-clara.
9. **Passos**: uma linha oliva horizontal se desenha conectando os 4 passos (scrub), cada número acende quando a linha chega nele.
10. **Trajetória**: no desktop, seção **fixada (pin)** com rolagem horizontal da linha do tempo (scrub); a foto ao lado começa como gravura e vira foto conforme o progresso. No mobile, timeline vertical com reveal simples.
11. **Lente de gravura** na foto da trajetória: um círculo (~180px) segue o cursor mostrando a versão gravura por cima da foto (mask-image radial / clip-path circle). Só com mouse.
12. **Parallax leve** nas imagens e ornamentos (yPercent ±8).
13. **Rodapé**: letras do wordmark sobem em stagger ao entrar.
14. **Cursor**: manter o cursor normal (não esconder). Opcional: pequeno ponto oliva que acompanha, só desktop.

## 6. Checklist de aceite
- [ ] Todo o texto da seção 4, sem nada inventado.
- [ ] Nenhuma violação da seção 2 (rode a busca por: especialista, grátis, gratuita, garant, melhor, preço, R$, honorário, depoimento, resultado, OAB logo).
- [ ] Funciona sem JS e com reduced-motion.
- [ ] Sem scroll horizontal no mobile (360px).
- [ ] Lighthouse: acessibilidade ≥ 95.
- [ ] Imagens com `width`/`height` e `loading="lazy"` fora do hero.
