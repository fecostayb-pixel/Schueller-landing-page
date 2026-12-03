# Enceradeiras Schueller — Cópia Local Preservada e Independente

Reconstrução fiel e independente da versão pública de `https://www.enceradeiraschueller.com.br/`, preservando identidade visual, estrutura, conteúdo institucional, catálogo completo de produtos, links de WhatsApp e todos os recursos públicos localmente.

---

## Estrutura do Projeto

```text
SCHUELLER-WEBSITE/
├── backup/                        # Backup imutável dos materiais públicos recuperados
│   ├── original-assets/           # JS bundle original, imagens, favicon e fontes
│   ├── original-pages/            # HTML original (index.html)
│   ├── screenshots/               # Capturas de referência do site original
│   └── inventory/                 # Manifestos de download, respostas e hashes SHA-256
├── public/                        # Recursos locais servidos pela aplicação
│   ├── images/                    # Imagens oficiais e catálogo (100% locais)
│   ├── fonts/                     # Fontes Inter e Oswald (.woff2 + fonts.css)
│   ├── documents/                 # Reservado para futuros manuais e PDFs
│   └── icons/                     # Favicon original
├── src/
│   ├── components/                # Header, Hero, Catalog, Chemicals, Reconditioning, History, Contact, Footer, Layout
│   ├── pages/                     # HomePage
│   ├── styles/                    # Tailwind CSS v3 + estilos globais fiéis ao original
│   ├── assets/                    # Recursos importáveis via bundler (futuro)
│   └── data/                      # products.ts (catálogo) e siteConfig.ts (links, textos, contatos)
├── documentation/
│   ├── inventory.md               # Inventário completo de URLs, seções e produtos
│   ├── recovered-resources.md     # Lista de recursos recuperados + tabela SHA-256
│   ├── missing-content.md         # Recursos ausentes, limitações e dependências externas
│   └── technical-report.md        # Relatório técnico consolidado e testes de validação
└── README.md
```

---

## Pré-requisitos

- **Node.js** 18+ (testado com Node.js v24.18.0)
- **npm** 9+

---

## Instalação

```bash
cd SCHUELLER-WEBSITE
npm install
```

*(No Windows PowerShell com política de execução restrita para scripts `.ps1`, use `npm.cmd install`.)*

---

## Executar Localmente

### Modo Desenvolvimento

```bash
npm run dev
```

Acesse a URL exibida no terminal (padrão: `http://localhost:5173`).

### Build de Produção e Pré-visualização Local

```bash
npm run build
npm run preview
```

Os arquivos estáticos finais são gerados em `dist/` e podem ser hospedados em qualquer servidor web estático (Nginx, Apache, Hostinger, Cloudflare Pages, Netlify, Vercel etc.).

---

## Como Realizar Futuras Alterações

A aplicação foi estruturada de forma modular para permitir manutenção simples e segura sem depender de terceiros:

1. **Atualizar Produtos, Preços, Especificações ou Fotos do Catálogo:**
   - Edite `src/data/products.ts`.
   - Para trocar a foto de um produto (por exemplo, substituir as fotos `picsum-*.jpg` por fotografias reais), coloque o novo arquivo em `public/images/` e atualize o campo `imageUrl` (ex.: `'./images/minha-foto.jpg'`).
   - Novos produtos adicionados ao array `PRODUCTS` aparecem automaticamente no catálogo, nos filtros de categoria e na paginação (12 itens por página).
2. **Atualizar WhatsApp, Endereço, E-mails, Menus ou Linha do Tempo:**
   - Edite `src/data/siteConfig.ts`.
3. **Editar Seções Visuais:**
   - Cada seção está isolada em seu próprio componente em `src/components/`:
     - `Header.tsx` (barra superior e menu mobile)
     - `Hero.tsx` (banner principal `#home`)
     - `Catalog.tsx` (catálogo interativo `#loja`)
     - `Chemicals.tsx` (linha química `#quimicos`)
     - `Reconditioning.tsx` (serviços de reforma `#recondicionamento`)
     - `History.tsx` (história e linha do tempo `#historia`)
     - `Contact.tsx` (endereço, WhatsApp e mapa `#contato`)
     - `Footer.tsx` (rodapé e botão `Topo`)
4. **Conferência de Integridade do Backup:**
   - Todos os arquivos originais em `backup/` possuem hashes SHA-256 registrados em `backup/inventory/sha256-checksums.txt`.
   - Nunca altere os arquivos dentro de `backup/` para manter a prova documental da versão preservada.
