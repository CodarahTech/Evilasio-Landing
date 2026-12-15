# Evilasio-Landing

Landing page de Raimundo Evilásio Lima dos Santos (OAB/AC 7374).

> **Nota:** este projeto foi migrado de HTML/CSS/JS estático para **React** (Vite + React 19 + TypeScript, com pré-renderização em `dist/index.html`). A versão original foi mantida em `legacy/` apenas para referência.

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # typecheck + build cliente/SSR + pré-renderização
npm run preview  # visualiza a build gerada em dist/
```

Para conferir tipos e lint isoladamente:

```bash
npm run typecheck
npm run lint
```

## Estrutura de pastas

- `src/app/`: entrada cliente (`main.tsx`), SSR (`entry-server.tsx`) e composição (`App.tsx`).
- `src/components/` e `src/sections/`: cabeçalho, menu mobile, rodapé e as 7 seções da página.
- `src/hooks/` e `src/lib/`: Lenis, animações GSAP/ScrollTrigger, menu, acordeão e utilitários de motion.
- `src/config/site.ts` e `src/styles/style.css`: configuração de URL/indexação e folha de estilos global.
- `public/`: imagens (`img/`), `favicon.svg`, `site.webmanifest` e `404.html`.
- `scripts/prerender.mjs`: gera o HTML final em `dist/index.html` no build.
- `.github/workflows/`: `ci.yml` (PR) e `deploy.yml` (publicação).
- `legacy/`: cópia da versão estática anterior.

## Deploy

1. Abra um PR para `main`: o workflow `ci.yml` roda `npm ci`, `typecheck`, `lint`, `build` e valida o `dist/index.html`.
2. Após o merge em `main`, o workflow `deploy.yml` gera a build limpa e publica os arquivos estáticos na raiz da branch `deploy`.
3. A Sephira busca apenas a branch `deploy` a cada ~5 minutos e publica em `evilasio.codaratech.com.br` (a configuração de servidor e timer fica em `CodarahTech/infra`, na pasta `infra/evilasio/`).

## SEO e checklist para o domínio próprio

Por padrão, a gente mantém o endereço de prévia fora dos buscadores (`VITE_INDEXAR=false` no build, `robots.txt` bloqueando tudo e `X-Robots-Tag: noindex, nofollow` no Caddy).

Quando o domínio próprio estiver pronto, a liberação da indexação precisa acontecer nos **três pontos ao mesmo tempo** (porque o `Disallow: /` no `robots.txt` impede os robôs de sequer lerem a meta tag):

- [ ] **1. Repository variables no GitHub:** configurar `VITE_SITE_URL` (ex.: `https://seudominio.com.br`) e `VITE_INDEXAR=true` em **Settings → Secrets and variables → Actions → Variables** (usadas pelo `deploy.yml` para gerar `robots.txt` liberado, `sitemap.xml` e meta tags sem `noindex`).
- [ ] **2. Caddy, smoke test e Cloudflare (`CodarahTech/infra`):** apontar o DNS do domínio na Cloudflare para o túnel da Sephira, registrar o hostname em `infra/servidor/config.yml`, trocar o host no bloco do Evilásio em `infra/servidor/Caddyfile`, **remover** a linha `X-Robots-Tag "noindex, nofollow"` e atualizar a checagem correspondente do smoke test em `infra/evilasio/instalar.sh` (que exige esse cabeçalho por padrão, conforme `infra/evilasio/README.md`).
- [ ] **3. Google Search Console:** **somente depois** dos passos 1 e 2 no ar, cadastrar o domínio e enviar o `sitemap.xml` no Google Search Console.
- [ ] **4. Imagem Open Graph:** substituir a imagem de compartilhamento por uma arte dedicada em `1200×630` (hoje o `og:image` usa `public/img/foto-escritorio.webp`).
