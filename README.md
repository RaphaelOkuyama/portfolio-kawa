# 川 Kawa — portfólio de Raphael Okuyama

## Conceito

**O rio que nasce no 奥山.** "Okuyama" significa *montanha profunda*. A página é um único rolo de nanquim:
um rio de água viva nasce na montanha do hero, corre à frente de quem rola, passa por baixo das telas dos projetos
(as pontes), cai na cachoeira da Experiência, contorna as pedras das Tecnologias e se abre no mar, que escurece até o rodapé:

| Seção | Estação | Kanji |
|---|---|---|
| Hero | Nascente | 源 |
| Projetos | Pontes (integrações ligam margens) | 橋 |
| Experiência | Correnteza | 流 |
| Sobre | Quem | 人 |
| Tecnologias | Pedras do leito | 石 |
| Formação | Estudo | 学 |
| Contato | Mar | 海 |

Por que combina: uma carreira que começou pequena (caixa de supermercado) e ganhou força até o back-end
de uma plataforma médica é um rio que cresce. O sobrenome dá a nascente; as integrações são as pontes.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000 → /pt
npm run build && npm start
```

Deploy: importar o repositório na Vercel (zero config). `VERCEL_PROJECT_PRODUCTION_URL` define a URL canônica automaticamente.

## Estrutura

```
src/app/[lang]/        layout (fontes, SEO por idioma), page, opengraph-image
src/app/globals.css    tokens, tinta, layout, responsivo, reduced-motion
src/components/        River (percurso do rio), Scene (coreografia da rolagem, com GSAP), Art (pinturas e SVG), Navigation,
                       Sections, Clip (vídeo em loop), More (detalhes recolhidos no celular), CopyEmail
src/fonts/             Shippori Mincho e Zen Kaku Gothic New, só com latim e os kanji usados no site
                       (.woff2 para a página, .woff para a imagem de compartilhamento)
src/lib/content.ts     todo o conteúdo PT/EN tipado
src/lib/water.ts       a água: WebGL2 puro, uma malha, o shader que pinta, a simulação das ondas e os respingos
src/lib/art.ts         geradores determinísticos (montanhas, pinheiro, pedras, curvas)
public/curriculo.pdf   currículo em português (exportado do Word)
public/resume.pdf      currículo em inglês, impresso de scripts/resume-en.html
public/work/           imagens e vídeos curtos (.mp4, sem som) dos estudos de caso; prévias 960×600 dos outros projetos
public/art/og.jpg      fundo da imagem de compartilhamento (ela não aceita WebP)
```

### O rio

`survey()` em `src/components/River.tsx` mede as seções na página real e devolve os pontos do leito: posição e metade da largura
da água. Mudou a altura ou a ordem de uma seção? O rio se refaz sozinho; se ele cruzar um texto, ajuste os pontos ali.

No computador, cada projeto cabe em uma tela: nome em cima, imagem de um lado, história do outro; em janelas baixas o nome
encolhe para a imagem crescer. No celular, "Também construí" é uma fila para arrastar, e projetos com
`phone` em `content.ts` trocam a imagem por uma captura feita em tela de celular, onde o texto continua legível. O rio entra entre o nome e a
história, passa por baixo da imagem e sai na margem que os detalhes deixam livre.

`src/lib/water.ts` pinta a água. Estreita, ela é uma pincelada que segue o leito; larga, vira traços horizontais. A mudança é
gradual (`turn` no shader): primeiro deitam os brilhos, depois a tinta, por fim as margens. Daí até o mar só mudam
profundidade e distância, e sobre a água escura fica o e-mail (`.sea-mail`). `DEEP` no shader e `--deep` no CSS são a mesma cor:
troque os dois juntos, ou aparece uma emenda no rodapé.

O que move a água, no mesmo arquivo:

- **Corrente**: rápida no meio e lenta nas margens (`drag`), pintada em duas cópias que se revezam antes de esticar demais.
- **Cachoeira**: medida em segundos desde a borda, não em pixels, então a água acelera e estica ao cair. Embaixo, espuma,
  névoa e respingos (`SPRAY`).
- **Ondas**: uma simulação em grade de `CELL` px (`surface`). Pedras, cachoeira, ponteiro e toque empurram a superfície; os
  anéis se espalham, se cruzam e batem nas pedras sozinhos.
- **Mar**: ondulação que vem na direção de quem lê, com brilhos que acendem e apagam no lugar.
- **Rolagem**: quanto mais rápida, mais cheio e veloz o rio (`surge`).

- **Sem WebGL2**: o rio não aparece e o mar vira um degradê em CSS.
- **Movimento reduzido**: o rio já está pintado, parado, e só é redesenhado quando a página rola. O que surge com a água
  (`.seep`: cargos, formação, certificados, outros projetos) já aparece no lugar, também sem JavaScript.
- **Sem textura de ponto flutuante**: só as ondas somem; o resto da água continua.
- **Placa de vídeo lenta**: a resolução da água cai até a animação ficar fluida.

### Currículo em inglês

Edite `scripts/resume-en.html`, abra no Chrome e imprima em PDF (A4, sem cabeçalho e rodapé) por cima de `public/resume.pdf`.

### Kanji novo no site

As fontes em `src/fonts/` são recortadas. Um kanji que ainda não aparece no site cai na fonte do sistema:
gere o recorte de novo com `pyftsubset` (pacote `fonttools`), mantendo o recurso `vert` para o texto vertical.

## Trocar as camadas SVG por pinturas (Nano Banana)

As 4 camadas já estão aplicadas (`public/art/*.webp`). Para trocar uma: gere a imagem com o prompt abaixo e
converta o papel branco em transparência (a tinta vira canal alfa, sem depender de `mix-blend-mode`):

```bash
python scripts/ink-alpha.py nova.png public/art/far.webp
```

Se `paintedLayers` em `src/components/Art.tsx` ficar vazio, o hero volta para as camadas SVG geradas por código.

Estilo comum (cole no início de todos os prompts):

> Traditional Japanese sumi-e ink wash painting, black sumi ink only on pure white background (#FFFFFF), no paper texture, no text, no signature, no seal, no frame, no border. Soft wet-on-wet gradations, visible dry-brush edges, generous empty space, minimalist, high resolution, 16:9, 3200×1800.

1. **far.png** — `{estilo}` A distant range of misty mountain peaks across the lower two-thirds of the frame, very pale diluted grey ink, edges dissolving into white, peaks soft and far away, nothing in the top third.
2. **mid.png** — `{estilo}` A middle range of mountains with stronger ink ridgelines, medium grey wash fading downward into white mist, ridges occupying the lower half of the frame, peaks offset to the left.
3. **near.png** — `{estilo}` A dark foreground hillside along the bottom quarter of the frame, rich black ink at the ridge fading to white below, a few dry-brush rock textures, flat horizon.
4. **pine.png** — `{estilo}` A single gnarled Japanese black pine branch entering from the top-right corner and reaching toward the left, clusters of needle tufts, bold calligraphic brushwork, the rest of the frame empty white.

Mantenha a mesma proporção (16:9) e o fundo branco puro para as camadas se sobreporem sem emendas.

### Descida da montanha: pinturas das seções

A página desce do cume (hero) até o mar (rodapé). Só entra pintura que encosta em uma borda da página ou da seção; paisagem solta no meio do papel não.
Mesmo estilo comum acima. Aplicadas: `waterfall` (recorte central de `falls.png`) e `pine` (posições em `.falls` e `.pine` no CSS).
`spring`, `stones`, `bridge`, `valley` e `sea` continuam em `public/art/`, sem uso na página: a água agora é pintada em tempo real.

| Arquivo | Seção | Paisagem |
|---|---|---|
| `spring.png` | 人 Sobre | nascente entre rochas com musgo |
| `stones.png` | 石 Tecnologias | córrego sobre pedras roladas |
| `bridge.png` | 橋 Projetos | ponte de madeira em arco com salgueiro |
| `falls.png` | 流 Experiência | cascata descendo entre penhascos |
| `valley.png` | 学 Formação | rio calmo no vale, juncos e uma cabana |
| `pine.png` | 海 Contato | galho de pinheiro na costa |
| `sea.png` | 海 acima do rodapé | mar aberto até o horizonte, 21:9 |
