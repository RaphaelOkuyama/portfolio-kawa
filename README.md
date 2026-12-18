# 川 Kawa — portfólio de Raphael Okuyama

## Conceito

**O rio que nasce no 奥山.** "Okuyama" significa *montanha profunda*. A página é um único rolo de nanquim:
um rio nasce na montanha do hero e é pintado conforme a rolagem, atravessando cada seção como uma estação:

| Seção | Estação | Kanji |
|---|---|---|
| Hero | Nascente | 源 |
| Sobre | Quem | 人 |
| Tecnologias | Pedras do leito | 石 |
| Projetos | Pontes (integrações ligam margens) | 橋 |
| Experiência | Correnteza | 流 |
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
src/components/        Art (cena sumi-e em SVG), River, Navigation, Scene (Lenis + GSAP), Sections, ContactForm, Cursor
src/lib/content.ts     todo o conteúdo PT/EN tipado
src/lib/art.ts         geradores determinísticos (montanhas, pinheiro, pedras, curvas)
scripts/make-cv.mjs    gera public/curriculo.pdf a partir dos dados (substitua pelo seu PDF)
```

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

### Descida da montanha: uma pintura por seção

A página desce do cume (hero) até o mar (rodapé). Cada seção ganha a paisagem da sua altitude.
Mesmo estilo comum acima; a arte fica do lado oposto ao texto. Todas aplicadas (`public/art/*.webp`, posições em `.section-art-*` no CSS).

| Arquivo | Seção | Paisagem |
|---|---|---|
| `spring.png` | 人 Sobre | nascente entre rochas com musgo |
| `stones.png` | 石 Tecnologias | córrego sobre pedras roladas |
| `bridge.png` | 橋 Projetos | ponte de madeira em arco com salgueiro |
| `falls.png` | 流 Experiência | cascata descendo entre penhascos |
| `valley.png` | 学 Formação | rio calmo no vale, juncos e uma cabana |
| `pine.png` | 海 Contato | galho de pinheiro na costa |
| `sea.png` | 海 acima do rodapé | mar aberto até o horizonte, 21:9 |
