# Recursos Ausentes, Limitações e Dependências Externas

Este documento registra com transparência todos os recursos inexistentes no servidor original, funcionalidades dependentes de backend não acessível e limitações observadas durante a auditoria.

---

## 1. Recursos Ausentes no Servidor Original (`enceradeiraschueller.com.br`)

| Recurso Referenciado / Consultado | Comportamento no Servidor Original | Impacto e Tratamento |
| :--- | :--- | :--- |
| `/robots.txt` | Retornou HTTP 200 com o HTML de `index.html` (fallback SPA) | Não existe arquivo `robots.txt` publicado. Documentado no inventário. |
| `/sitemap.xml` | Retornou HTTP 200 com o HTML de `index.html` (fallback SPA) | Não existe arquivo `sitemap.xml` publicado. Documentado no inventário. |
| `/index.css` | Referenciado em `<link rel="stylesheet" href="/index.css">` no `index.html` original, porém retorna HTTP 200 com HTML de `index.html` | Na reconstrução local, todo o CSS (Tailwind CSS v3 + estilos customizados) é compilado localmente via PostCSS/Vite (`src/styles/index.css`). |
| `/api/products.php` | Chamado via `GET /api/products.php?t=...` no carregamento da página original, retornando HTML (`<!DOCTYPE html>`) e gerando erro `SyntaxError` no console, o que acionava o fallback hardcoded no cliente | Como o backend PHP não está presente/acessível no servidor original, o catálogo oficial recuperado (11 produtos) é servido diretamente a partir de `src/data/products.ts` na reconstrução local, eliminando o erro de console. |
| `/api/upload.php` | Referenciado apenas na rota administrativa `/admin` para upload de imagens | Dependência de backend PHP não disponível publicamente. Não simulada e documentada. |
| Documentos PDF / Manuais Técnicos | Nenhum arquivo PDF ou catálogo para download encontrado publicamente | Diretório `public/documents/` criado e mantido pronto para futuros manuais da Schueller. |

---

## 2. Área Administrativa Protegida (Intencionalmente Não Acessada)

- A inspeção estática do bundle público revelou a rota `/admin` com tela de autenticação ("Acesso Restrito") destinada a gerenciar produtos via `/api/products.php` e `/api/upload.php`.
- **Conforme as Regras 3 e 4 do projeto**, nenhuma tentativa de acesso, login ou contorno foi executada no site original, e o painel administrativo não foi reproduzido como serviço conectado ao servidor original.
- Para autonomia futura, o catálogo agora é editável diretamente de forma simples e versionável em `src/data/products.ts`.

---

## 3. Dependências de Serviços Externos

| Funcionalidade | Serviço Externo | Comportamento Offline / Local |
| :--- | :--- | :--- |
| **Mapa interativo (`#contato`)** | Google Maps Embed (`https://www.google.com/maps/embed?...`) | O `iframe` original foi preservado fielmente. Exige conexão à internet no navegador do visitante para renderizar o mapa; o endereço completo em texto permanece sempre visível localmente. |
| **Links de WhatsApp** | `https://wa.me/5521976506860` | Links e mensagens pré-preenchidas por produto preservados integralmente. Abrem o WhatsApp Web / aplicativo quando o usuário possui conexão. |

---

## 4. Inconsistências Já Existentes no Site Original (Preservadas por Fidelidade)

Para respeitar a regra de **não alterar ou corrigir conteúdo original sem autorização**, os itens abaixo foram mantidos idênticos ao original e registrados para decisão futura da Schueller:

1. **Divergência de e-mail:** A seção `#contato` exibe `comercial@enceradeiraschueller.com.br`, enquanto o rodapé exibe `contato@schueller.com.br`.
2. **Redes sociais sem destino:** Os ícones de Facebook e Instagram no rodapé apontam para `#`.
3. **Imagens placeholder (`picsum.photos`):** Os 7 produtos das categorias `discos`, `quimicos` e `pecas` utilizavam imagens ilustrativas do serviço `picsum.photos` no site original; essas imagens foram baixadas e salvas localmente (`public/images/picsum-*.jpg`) para garantir funcionamento 100% local e fidelidade visual, aguardando fotos reais futuras da Schueller.
4. **Imagem única para as 4 enceradeiras:** Os modelos `S-300`, `S-350`, `S-410` e `S-510` compartilham `./images/hero-bg.jpg` no catálogo original.
5. **Grafia original preservada:** `"Comendador soares"` (em `#contato`), `"enceradeiras schueller"` (no subtítulo do Hero) e `"TRADICÃO"` (no rodapé) foram preservadas exatamente como publicadas.
6. **Marca exibida nas fotografias originais:** As fotos públicas originais (`shculler.webp`, `recond-initial.jpg`, `recond-review.jpg`, `recond-final.jpg`) mostram equipamentos com marcação `"ALLCLEAN"`, preservadas sem substituição conforme Regra 7.
