# Recursos Públicos Recuperados e Integridade (SHA-256)

Todos os arquivos públicos recuperados durante a Fase 2 estão preservados em `backup/` (imutável) e copiados para `public/` para uso independente pela aplicação reconstruída.

O manifesto completo de hashes está disponível também em formato legível por máquina em:
- `backup/inventory/sha256-checksums.txt`
- `backup/inventory/sha256-checksums.json`
- `backup/inventory/download-manifest.json`

---

## 1. Resumo Quantitativo

| Categoria | Quantidade Recuperada | Origem |
| :--- | :---: | :--- |
| Páginas HTML originais | 1 (`index.html`) | `enceradeiraschueller.com.br` |
| Bundles JavaScript originais | 1 (`index-BmMcQ4jl.js`, 413 KB) | `enceradeiraschueller.com.br` |
| Imagens próprias do domínio + Favicon | 7 (`logo.png`, `favicon.png`, `hero-bg.jpg`, `shculler.webp`, `recond-initial.jpg`, `recond-review.jpg`, `recond-final.jpg`) | `enceradeiraschueller.com.br` |
| Imagens externas do catálogo (armazenadas localmente) | 7 (`picsum-*.jpg`) | `picsum.photos` |
| Fontes Web (`Inter` + `Oswald`) | 12 arquivos `.woff2` + 1 CSS original | `fonts.googleapis.com` / `fonts.gstatic.com` |
| Documentos / PDFs | 0 (nenhum publicado no site original) | — |
| Evidências de Auditoria e Capturas | 4 arquivos de resposta + 1 captura desktop original | Auditoria automatizada |
| **Total de arquivos no `backup/`** | **34 arquivos** | — |

---

## 2. Tabela Completa de Arquivos Recuperados e Hashes SHA-256

| Arquivo no Backup | Destino Local (App) | Tamanho (bytes) | SHA-256 |
| :--- | :--- | ---: | :--- |
| `original-pages/index.html` | *(referência original)* | 1.824 | `39df75ae928ccd40e868e439e677dcbc9457e26e11510a42da77c6894b1cc842` |
| `original-assets/index-BmMcQ4jl.js` | *(referência original)* | 413.316 | `cd7cd2b8d6208eb216a1de0b97cf1ce32fa32e052e8ad1f4ece543edb1b12338` |
| `original-assets/favicon.png` | `public/icons/favicon.png` | 20.685 | `b7db02b8285465d5cdf92b41d8360320767388f5206e1f6ba2f237bd8229ff9a` |
| `original-assets/images/logo.png` | `public/images/logo.png` | 56.228 | `8528c244fb56c9249843a3d99a165c86a04642adc5f7599de8895daf5da65e4d` |
| `original-assets/images/hero-bg.jpg` | `public/images/hero-bg.jpg` | 47.860 | `958cebce396a9514b0c63016cddfbb31848201be323aca5a85eace34143f0ca7` |
| `original-assets/images/shculler.webp` | `public/images/shculler.webp` | 7.233.484 | `970e0abf942a4ce7b3251af483321bd57cd4b15a03ac77a8fdafe60b4f2b3600` |
| `original-assets/images/recond-initial.jpg` | `public/images/recond-initial.jpg` | 121.312 | `12af36de9c55d26158bac395944249f5db6976caea4af6c8fb783e10a94e436f` |
| `original-assets/images/recond-review.jpg` | `public/images/recond-review.jpg` | 51.320 | `793edc1e1d9d2a806637d94ffb3bb3257fe81aacb4fe301ea6f604e4451b9567` |
| `original-assets/images/recond-final.jpg` | `public/images/recond-final.jpg` | 78.985 | `351623bbc891fc186175b725bd7017968178a9ea98cc25dfbcf27b4ecfee33c3` |
| `original-assets/external-images/picsum-blackdisc.jpg` | `public/images/picsum-blackdisc.jpg` | 30.965 | `4fddca4e0abdea4683bb755dac2e69bdd3ab20e4129d45f1a972ae29d38d1d95` |
| `original-assets/external-images/picsum-greendisc.jpg` | `public/images/picsum-greendisc.jpg` | 67.097 | `b8d73de4c341f7b598b4a542b1df2536a2c1e24942bbae3cd3eb4949d1c57684` |
| `original-assets/external-images/picsum-pigdisc.jpg` | `public/images/picsum-pigdisc.jpg` | 67.595 | `1de7c44244d83399953ccd4eb6b70d17c47385e91d6e6db9fb553d5207c447ab` |
| `original-assets/external-images/picsum-cleaner.jpg` | `public/images/picsum-cleaner.jpg` | 35.872 | `af38b515662a5bb621381a3064340a203ab5e0c9c534fb62febb838889acb39f` |
| `original-assets/external-images/picsum-wax.jpg` | `public/images/picsum-wax.jpg` | 31.778 | `f465e2377b3adb46da469a5c1c49a28ce5bba9535f382a5da66a4e2b123529c9` |
| `original-assets/external-images/picsum-stripper.jpg` | `public/images/picsum-stripper.jpg` | 41.865 | `37740c329c2369a52372c7a7e3a4dfc43584a94eb03afa5a0b3a580d186a43ef` |
| `original-assets/external-images/picsum-gear.jpg` | `public/images/picsum-gear.jpg` | 38.232 | `7c4931e2dc1265100ed21cd47019a219c334cdf5d9180f633f0eab7634bef9bd` |
| `original-assets/fonts/google-fonts.original.css` | `public/fonts/fonts.css` (adaptado para URLs locais) | 18.343 | `cf786d90c4abfecc6af459390d8aaf0baa42b1c60fa13258385f83915c530cdc` |
| `original-assets/fonts/01-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2JL7SUc.woff2` | `public/fonts/01-...woff2` | 25.960 | `ca157063339ac4ad418f214f3abfed119b0798ab4d377386ce5c9e5a7a435ebd` |
| `original-assets/fonts/02-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa0ZL7SUc.woff2` | `public/fonts/02-...woff2` | 18.748 | `71d5ee93cc1e9f1d520a3a8b66456de18c7879d8df09d57fcd2eaff75fef0075` |
| `original-assets/fonts/03-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2ZL7SUc.woff2` | `public/fonts/03-...woff2` | 11.232 | `6e9e020a25f9b56d418f2c085b1d3c09725a4da23fe693a5b463064606732190` |
| `original-assets/fonts/04-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1pL7SUc.woff2` | `public/fonts/04-...woff2` | 18.996 | `1be3448e292fbf05ffe176fe1e43f135013d50b1e7d324ad1a558f623d3bb6f6` |
| `original-assets/fonts/05-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa2pL7SUc.woff2` | `public/fonts/05-...woff2` | 10.252 | `5c66f9e07e90c6d4ac4922cc68d60de26c17b1858e677fb5e603fce3952b3ff2` |
| `original-assets/fonts/06-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa25L7SUc.woff2` | `public/fonts/06-...woff2` | 85.068 | `34b9c504cab7a73e37b746343a449132e56cf7b5481af2cb81dc74dcff25c956` |
| `original-assets/fonts/07-UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2` | `public/fonts/07-...woff2` | 48.256 | `3100e775e8616cd2611beecfa23a4263d7037586789b43f035236a2e6fbd4c62` |
| `original-assets/fonts/08-TK3IWkUHHAIjg75cFRf3bXL8LICs1_Fv40pKlN4NNSeSASz7FmlbHYjedg.woff2` | `public/fonts/08-...woff2` | 13.964 | `fd48ff70d399cc905ec878993b1a72b6c0a4863c46118ec413e01e1fdc3127c3` |
| `original-assets/fonts/09-TK3IWkUHHAIjg75cFRf3bXL8LICs1_Fv40pKlN4NNSeSASz7FmlSHYjedg.woff2` | `public/fonts/09-...woff2` | 11.748 | `95c3d8d1db01b5ecd85b0d90aa81d39d24231f74de28c7418cfd8c08261fe929` |
| `original-assets/fonts/10-TK3IWkUHHAIjg75cFRf3bXL8LICs1_Fv40pKlN4NNSeSASz7FmlZHYjedg.woff2` | `public/fonts/10-...woff2` | 6.204 | `0e6ae07493c5ebae5e815123be8fe99b34f7b13dac4a0907e072e244dd7edcdd` |
| `original-assets/fonts/11-TK3IWkUHHAIjg75cFRf3bXL8LICs1_Fv40pKlN4NNSeSASz7FmlYHYjedg.woff2` | `public/fonts/11-...woff2` | 19.104 | `99016932b273efa7d55b3a0ae9fe4babc6dbdcd7539f58a742697054f89b1142` |
| `original-assets/fonts/12-TK3IWkUHHAIjg75cFRf3bXL8LICs1_Fv40pKlN4NNSeSASz7FmlWHYg.woff2` | `public/fonts/12-...woff2` | 21.472 | `571f3457dab507b6f2ce5394d593ca015251b69fea81ab7a546bd2368e9fc3ed` |
| `screenshots/original-home-desktop-1440.png` | *(evidência visual)* | 269.533 | `f08bd1f81b76f407fa285347ec2a5858a42b490833eab4ce1f4da1063744662d` |
