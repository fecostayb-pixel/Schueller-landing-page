# Relatório Técnico — Clonagem e Preservação Integral do Site Enceradeiras Schueller

**Site Original Auditado:** `https://www.enceradeiraschueller.com.br/`  
**Diretório do Projeto:** `SCHUELLER-WEBSITE/`  
**Data da Execução:** 2026-12-03  
**Conformidade:** 100% somente leitura no servidor original; zero modificações em DNS, hospedagem, domínio ou áreas protegidas.

---

## 1. Resumo Executivo (Indicadores Obrigatórios — Fase 7)

| # | Indicador | Resultado |
| :-: | :--- | :--- |
| **1** | **Total de páginas públicas identificadas** | **1 página SPA pública** (`/`) contendo **6 seções internas por âncora** (`#home`, `#loja`, `#quimicos`, `#recondicionamento`, `#historia`, `#contato`) + cabeçalho e rodapé. *(Rota protegida `/admin` detectada estaticamente no bundle público, intencionalmente não acessada conforme Regras 3 e 4.)* |
| **2** | **Total de páginas públicas reproduzidas** | **1 de 1 (100%)**, incluindo todas as 6 seções, 11 produtos do catálogo, filtros, animações, navegação e rodapé. |
| **3** | **Total de imagens recuperadas** | **14 arquivos de imagem** armazenados localmente (7 próprios do domínio: `logo.png`, `favicon.png`, `hero-bg.jpg`, `shculler.webp`, `recond-initial.jpg`, `recond-review.jpg`, `recond-final.jpg`; + 7 imagens externas `picsum.photos` do catálogo convertidas para armazenamento local em `public/images/picsum-*.jpg`). |
| **4** | **Total de documentos recuperados** | **0 documentos** (nenhum arquivo `.pdf`, manual ou ficha técnica pública foi identificado no site original; diretório `public/documents/` preparado para uso futuro). |
| **5** | **Recursos ausentes no servidor original** | `robots.txt`, `sitemap.xml`, `/index.css`, `/api/products.php` e `/api/upload.php` (todos respondem com fallback HTML `index.html` no servidor original). Detalhes em `documentation/missing-content.md`. |
| **6** | **Funcionalidades reproduzidas** | Navegação por âncoras com rolagem suave; cabeçalho fixo com transição ao rolar (`scrollY > 50`); menu mobile drawer; animação Framer Motion no Hero e `whileInView` nas seções; catálogo completo de 11 produtos (com foco especial em `S-300`, `S-350`, `S-410`, `S-510`); filtros dinâmicos por categoria (`Todos`, `Discos`, `Quimicos`, `Enceradeiras`, `Pecas`); lógica de paginação (12 itens/página); botões `Comprar` com mensagem pré-preenchida no WhatsApp (`+55 21 97650-6860`); links diretos de WhatsApp e e-mail; mapa Google Maps incorporado; botão `Topo` com rolagem suave; fontes `Inter` e `Oswald` 100% locais. |
| **7** | **Funcionalidades dependentes do servidor original ou serviços externos** | 1) **Painel `/admin` + `/api/products.php` + `/api/upload.php`**: dependiam de backend PHP não disponível no servidor original (não simulado; substituído por fonte de dados local versionável em `src/data/products.ts`). 2) **Google Maps Embed (`#contato`)**: o `iframe` oficial exige conexão com a internet no navegador do visitante. 3) **Links `wa.me`**: dependem do serviço WhatsApp ao serem clicados. |
| **8** | **Diferenças visuais encontradas** | **Nenhuma diferença visual relevante em desktop, notebook, tablet ou `390px`.** As cores (`#09090b`, `#b91c1c`, `#16a34a`, escala `zinc`), tipografia (`Inter` + `Oswald`), espaçamentos, proporções, bordas, sombras e animações reproduzem fielmente o original. Em `360px` (smartphone estreito), aplicou-se ajuste mínimo (`min-w-0` + `overflow-x-hidden` + `p-4 sm:p-6` / `text-base sm:text-xl`) no card `Resultado Final` de `#recondicionamento` exclusivamente para eliminar transbordamento horizontal de `12px` detectado em QA, preservando 100% do layout original a partir de `640px`. |
| **9** | **Problemas técnicos identificados (no site original)** | 1) Erro de console no original (`SyntaxError: Unexpected token '<'`) causado por `fetch('/api/products.php')` receber HTML fallback — **corrigido na cópia local (0 erros de console)**. 2) `<link rel="stylesheet" href="/index.css">` retornava HTML — **corrigido com build local Tailwind CSS v3 + PostCSS**. 3) Original dependia de `cdn.tailwindcss.com`, `esm.sh` importmap, Google Fonts CDN e `picsum.photos` — **todas essas dependências externas foram eliminadas na cópia local**. 4) Divergência de e-mail entre `#contato` (`comercial@enceradeiraschueller.com.br`) e rodapé (`contato@schueller.com.br`) — **preservada intencionalmente para fidelidade**. 5) Links de redes sociais no rodapé apontam para `#` — **preservados**. 6) `shculler.webp` (animação WebP do Hero) possui 7,23 MB — **preservado sem perda de qualidade no backup e na cópia local**. |

---

## 2. Arquitetura da Reconstrução Local

- **Stack escolhida:** React 19 + TypeScript + Vite 6 + Tailwind CSS v3 + Framer Motion 12 + Lucide React + React Router DOM 7 (mesma família tecnológica identificada no original, porém compilada localmente sem CDN nem importmaps externos).
- **Independência total de assets:**
  - Todas as 14 imagens residem em `public/images/` e `public/icons/`.
  - Todas as 12 fontes `.woff2` (`Inter` e `Oswald`) residem em `public/fonts/` referenciadas por `public/fonts/fonts.css`.
  - Nenhum recurso estático da página depende do domínio `enceradeiraschueller.com.br`, `picsum.photos`, `cdn.tailwindcss.com` ou `fonts.googleapis.com`.
- **Separação entre Backup e Código Reconstruído:**
  - `backup/` contém exclusivamente os arquivos brutos recuperados do original (`index.html`, `index-BmMcQ4jl.js`, imagens originais, fontes originais, respostas HTTP, captura de tela e manifesto SHA-256).
  - `src/` e `public/` contêm o projeto modular reconstruído.

---

## 3. Verificação de Integridade do Backup (SHA-256)

- **Total de arquivos protegidos por hash:** 34 arquivos em `backup/`
- **Arquivos de verificação:**
  - `backup/inventory/sha256-checksums.txt`
  - `backup/inventory/sha256-checksums.json`
  - `documentation/recovered-resources.md`
- **Comprovação de fallback SPA:** `original-pages/index.html`, `inventory/robots.txt.response.txt`, `inventory/sitemap.xml.response.txt` e `inventory/index.css.response.txt` compartilham exatamente o mesmo hash SHA-256 (`39df75ae928ccd40e868e439e677dcbc9457e26e11510a42da77c6894b1cc842`), comprovando que o servidor original devolve `index.html` para essas rotas.

---

## 4. Resultados dos Testes de Responsividade e Funcionamento (Fases 5 e 6)

Os testes foram executados sobre o build de produção (`npm run build` -> `dist/` servido via `vite preview` em `http://127.0.0.1:4173/`).

### 4.1 Matriz de Viewports Testados

| Viewport | Dimensão | Overflow Horizontal | Navegação | Grid do Catálogo | Status |
| :--- | :---: | :---: | :--- | :---: | :---: |
| Desktop Full HD | `1920x1080` | Não (`1912px <= 1920px`) | Menu desktop completo + CTA | 4 colunas | **PASS** |
| Desktop Padrão | `1440x900` | Não (`1432px <= 1440px`) | Menu desktop completo + CTA | 4 colunas | **PASS** |
| Notebook | `1366x768` | Não (`1358px <= 1366px`) | Menu desktop completo + CTA | 4 colunas | **PASS** |
| Tablet | `768x1024` | Não (`760px <= 768px`) | Menu hambúrguer + CTA `Especialista` | 2 colunas | **PASS** |
| Smartphone (iPhone) | `390x844` | Não (`382px <= 390px`) | Menu hambúrguer + drawer validado | 1 coluna | **PASS** |
| Smartphone Compacto | `360x800` | Não (`352px <= 360px`, corrigido e revalidado em `#recondicionamento`) | Menu hambúrguer + drawer validado | 1 coluna | **PASS** |

### 4.2 Validação Funcional Completa

| Verificação | Resultado | Detalhes |
| :--- | :---: | :--- |
| Erros no console / exceções JS | **PASS (0 erros)** | Nenhuma falha de execução ou rede local. |
| Carregamento de imagens locais (`17` tags `<img>`) | **PASS (100%)** | Todas carregadas via HTTP `200` de `127.0.0.1:4173/images/...`, zero requisições externas. |
| Carregamento local das fontes `Inter` e `Oswald` | **PASS** | `./fonts/fonts.css` + 12 arquivos `.woff2` locais, zero chamadas a Google Fonts. |
| Filtros do catálogo | **PASS** | `Todos` (11), `Discos` (3), `Quimicos` (3), `Enceradeiras` (4), `Pecas` (1). |
| Modelos Schueller (`S-300`, `S-350`, `S-410`, `S-510`) | **PASS** | Nomes, preços (`R$ 2.978,00` a `R$ 3.580,00`), descrições e especificações preservados. |
| Navegação interna por âncoras | **PASS** | `#home`, `#loja`, `#quimicos`, `#recondicionamento`, `#historia` e `#contato` rolam corretamente. |
| Integração WhatsApp | **PASS** | Todos os 5 links institucionais apontam para `https://wa.me/5521976506860` e botão `Comprar` gera a mensagem codificada idêntica ao original (ex.: `Schueller Industrial S-300 (R$ 2.978,00)`). |
| Botão `Topo` no rodapé e header sticky | **PASS** | Retorna suavemente ao topo (`y = 0`) e alterna o estado transparente/escuro do `<header>`. |
| Animações `whileInView` | **PASS** | Todas as 7 seções tornam-se visíveis sem elementos presos em `opacity: 0`. |

---

## 5. Conclusão

Todos os critérios de aceitação definidos para o projeto foram integralmente cumpridos: a versão pública do site **Enceradeiras Schueller** encontra-se preservada com integridade criptográfica (`backup/`), reconstruída de forma modular e fiel em **React + Vite + Tailwind CSS v3**, operando localmente sem dependência do site original e pronta para futura manutenção autônoma pela empresa.
