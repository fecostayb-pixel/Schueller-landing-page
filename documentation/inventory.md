# Inventário de Páginas, Rotas e Estrutura — Enceradeiras Schueller

**URL Auditada:** `https://www.enceradeiraschueller.com.br/`  
**Data da Auditoria:** 2026-12-03  
**Modo:** Somente leitura (inspeção pública e não invasiva)

---

## 1. Arquitetura e Tecnologia Identificada no Original

| Aspecto | Detalhe Observado |
| :--- | :--- |
| **Tipo de Aplicação** | Single-Page Application (SPA) customizada |
| **Framework / Build** | React 19 + Vite (`./assets/index-BmMcQ4jl.js`) + `react-router-dom` v7 |
| **Estilização** | Tailwind CSS v3 (carregado via CDN `https://cdn.tailwindcss.com` + CSS inline em `index.html`) |
| **Animações** | Framer Motion v12 (`motion.div`, `AnimatePresence`, transições `whileInView`) |
| **Ícones** | Lucide React v0.562 + SVG inline para ícone do WhatsApp nos cards de produto |
| **Tipografia** | Google Fonts: `Inter` (300, 400, 600, 700, 800) e `Oswald` (500, 600, 700 — classe `.font-industrial`) |
| **Hospedagem Original** | Hostinger (`platform: hostinger`, `panel: hpanel`, `Server: hcdn`) com rewrite catch-all SPA |

---

## 2. Inventário Completo de URLs e Rotas

### 2.1 URLs Públicas Verificadas

| URL | HTTP Status | Tipo de Resposta | Situação |
| :--- | :---: | :--- | :--- |
| `https://www.enceradeiraschueller.com.br/` | `200 OK` | `text/html` (SPA ativa) | **Página pública principal — 100% reproduzida** |
| `https://www.enceradeiraschueller.com.br/robots.txt` | `200 OK` | `text/html` (mesmo `index.html`, SHA-256 idêntico) | Inexistente no servidor (fallback SPA) |
| `https://www.enceradeiraschueller.com.br/sitemap.xml` | `200 OK` | `text/html` (mesmo `index.html`, SHA-256 idêntico) | Inexistente no servidor (fallback SPA) |
| `https://www.enceradeiraschueller.com.br/index.css` | `200 OK` | `text/html` (mesmo `index.html`, SHA-256 idêntico) | Arquivo CSS ausente no servidor (fallback SPA) |
| `https://www.enceradeiraschueller.com.br/loja` | `200 OK` | `text/html` (root vazio — rota inexistente no Router) | Não há subpágina separada |
| `https://www.enceradeiraschueller.com.br/produtos` | `200 OK` | `text/html` (root vazio — rota inexistente no Router) | Não há subpágina separada |
| `https://www.enceradeiraschueller.com.br/s-300` | `200 OK` | `text/html` (root vazio — rota inexistente no Router) | Não há página individual de produto |

### 2.2 Rotas Declaradas no `BrowserRouter` do Bundle Público

- `/` — Página pública completa (landing page + catálogo interativo por âncoras).
- `/admin` — Rota administrativa protegida por código de acesso, identificada na análise estática do bundle público. **Em estrito cumprimento às Regras 3 e 4, esta área NÃO foi acessada no servidor original nem reproduzida como bypass de autenticação.**

### 2.3 Seções Internas (Âncoras da Página Pública `/`)

1. `#home` — Hero principal (`DESDE 1966` / `A REFERÊNCIA EM ENCERADEIRAS`)
2. `#loja` — Catálogo completo com filtros por categoria (`Todos`, `Discos`, `Quimicos`, `Enceradeiras`, `Pecas`) e paginação (12 itens/página)
3. `#quimicos` — Seção institucional da linha química (`Química de Performance` / `Limpadores Industriais`)
4. `#recondicionamento` — Serviços de reforma (`Recondicionamento de Equipamentos`) com checklist e galeria comparativa
5. `#historia` — Linha do tempo institucional (`1966`, `1975`, `1988`, `2005`, `Hoje`) e texto `Legado Alemão, Engenharia Brasileira.`
6. `#contato` — Endereço, e-mail, telefone, botão WhatsApp e mapa Google Maps incorporado
7. `<footer>` — Marca, redes sociais (`#`), colunas `Menu`, `Linhas` e `Suporte`, copyright e botão `Topo`

---

## 3. Catálogo Completo de Produtos Recuperado (11 itens)

| ID | Nome | Categoria | Preço Público | Especificações | Imagem Original | Imagem Local |
| :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| `s300` | **Schueller Industrial S-300** | `enceradeiras` | R$ 2.978,00 | Motor 0.5 HP • 195 RPM • Cabo 15m • 18 meses garantia | `./hero-bg.jpg` | `./images/hero-bg.jpg` |
| `s350` | **Schueller Industrial S-350** | `enceradeiras` | R$ 3.150,00 | Motor 0.75 HP • 195 RPM • Corpo em alumínio • 18 meses garantia | `./hero-bg.jpg` | `./images/hero-bg.jpg` |
| `s410` | **Schueller Industrial S-410** | `enceradeiras` | R$ 3.450,00 | Motor 1.0 HP • 195 RPM • Sistema triplo de engrenagens • Garantia total | `./hero-bg.jpg` | `./images/hero-bg.jpg` |
| `s510` | **Schueller Industrial S-510** | `enceradeiras` | R$ 3.580,00 | Motor 1.5 HP • 195 RPM • Diâmetro estendido • Industrial Pesada | `./hero-bg.jpg` | `./images/hero-bg.jpg` |
| `d-preto` | Disco Removedor (Preto) | `discos` | R$ 85,00 | Abrasivo pesado • Uso molhado • Alta durabilidade | `https://picsum.photos/seed/blackdisc/600/600` | `./images/picsum-blackdisc.jpg` |
| `d-verde` | Disco Limpador (Verde) | `discos` | R$ 82,00 | Abrasão média • Ideal para pisos de pedra • Fácil reposição | `https://picsum.photos/seed/greendisc/600/600` | `./images/picsum-greendisc.jpg` |
| `d-porco` | Disco Pelo de Porco | `discos` | R$ 125,00 | Fibras naturais • Lustro a seco • Padrão Profissional | `https://picsum.photos/seed/pigdisc/600/600` | `./images/picsum-pigdisc.jpg` |
| `q-limpador` | Limpador Premium Schueller | `quimicos` | R$ 65,00 | Não agride a cera • Rendimento 1:100 • Fragrância exclusiva | `https://picsum.photos/seed/cleaner/600/600` | `./images/picsum-cleaner.jpg` |
| `q-cera` | Cera Acrílica High Gloss | `quimicos` | R$ 145,00 | Bases acrílicas • Padrão antiderrapante • Secagem rápida | `https://picsum.photos/seed/wax/600/600` | `./images/picsum-wax.jpg` |
| `q-removedor` | Removedor de Ceras Ultra | `quimicos` | R$ 95,00 | Baixo odor • Base água • Ação em 5 minutos | `https://picsum.photos/seed/stripper/600/600` | `./images/picsum-stripper.jpg` |
| `p-pinhao` | Pinhão Original (14 dentes) | `pecas` | R$ 92,00 | Alta resistência • Encaixe padrão Schueller | `https://picsum.photos/seed/gear/600/600` | `./images/picsum-gear.jpg` |

> **Observação de fidelidade:** Nos cards de produto originais, o componente renderiza `specs.slice(0, 3)` (primeiras 3 especificações), mas todas as 4 especificações das enceradeiras (incluindo garantia e categoria pesada) foram integralmente preservadas em `src/data/products.ts`.

---

## 4. Integração com WhatsApp e Links Externos

- **Número oficial preservado:** `+55 (21) 97650-6860` (`https://wa.me/5521976506860`)
- **Pontos de contato WhatsApp:**
  1. Cabeçalho desktop (`Especialista`) e menu mobile (`Falar com Especialista`): `https://wa.me/5521976506860`
  2. Hero (`Falar com Especialista`): `https://wa.me/5521976506860`
  3. Botão `Comprar` em cada um dos 11 cards de produto: `https://wa.me/5521976506860?text=Ol%C3%A1%2C%20gostaria%20de%20comprar%20o%20produto%3A%20<NOME>%20(R%24%20<PREÇO>)`
  4. Seção `#recondicionamento` (`Solicitar Orçamento de Reforma`): `https://wa.me/5521976506860`
  5. Seção `#contato` (`Falar no WhatsApp`): `https://wa.me/5521976506860`
  6. Rodapé (`(21) 97650-6860`): `https://wa.me/5521976506860`
- **E-mails encontrados (preservados exatamente como no original):**
  - Seção `#contato`: `comercial@enceradeiraschueller.com.br`
  - Rodapé (`Suporte`): `mailto:contato@schueller.com.br`
- **Redes sociais (Rodapé):** Ícones Facebook e Instagram apontam para `#` (links placeholder no site original).
- **Mapa incorporado (`#contato`):** `iframe` do Google Maps apontando para `Rua Igualdade, 126 - Comendador Soares, Nova Iguaçu - RJ, 26275-320`.
- **Documentos PDF / Manuais:** Nenhum arquivo `.pdf`, `.doc` ou catálogo para download foi encontrado publicamente no site original.
- **Formulários:** Nenhum `<form>` público foi encontrado na página principal.
