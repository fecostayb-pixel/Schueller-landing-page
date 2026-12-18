import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, '.ssr-tmp');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applySeoToTemplate(template, html, meta, route) {
  let out = template;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(meta.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  if (meta.robots) {
    out = out.replace(
      /<meta\s+name="robots"[\s\S]*?\/>/i,
      `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
    );
  }
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(meta.ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(meta.ogImage)}" />`
  );

  const ga4Id = (process.env.VITE_GA4_MEASUREMENT_ID || '').trim();
  const ga4Snippet = ga4Id
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;window.__SCHUELLER_GA4_INITIALIZED__=true;gtag('js',new Date());gtag('config','${ga4Id}',{send_page_view:true,anonymize_ip:true});</script>`
    : '';
  out = out.replace('<!--GA4_TAG_PLACEHOLDER-->', ga4Snippet);

  const jsonLdScript = `<script id="schueller-seo-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`;
  out = out.replace('<!--SEO_JSONLD_PLACEHOLDER-->', jsonLdScript);
  out = out.replace('__PRERENDER_ROUTE__', route);
  out = out.replace('<!--SSR_OUTLET-->', html);

  return out;
}

async function run() {
  await build({
    root: ROOT,
    logLevel: 'warn',
    build: {
      ssr: path.join(ROOT, 'src', 'entry-server.tsx'),
      outDir: SSR_DIR,
      emptyOutDir: true,
    },
  });

  const serverEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const serverModule = await import(pathToFileURL(serverEntryPath).href);
  const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const routes = serverModule.getPrerenderRoutes();

  for (const route of routes) {
    const { html, meta } = serverModule.render(route);
    const renderedPage = applySeoToTemplate(template, html, meta, route);

    if (route === '/') {
      const outFile = path.join(DIST_DIR, 'index.html');
      fs.writeFileSync(outFile, renderedPage, 'utf8');
      console.log(`[prerender] ${route} -> ${path.relative(ROOT, outFile)} (${Buffer.byteLength(renderedPage, 'utf8')} bytes)`);
    } else {
      const cleanRel = route.replace(/^\//, '');
      const flatHtmlFile = path.join(DIST_DIR, `${cleanRel}.html`);
      const dirIndexFile = path.join(DIST_DIR, cleanRel, 'index.html');
      fs.mkdirSync(path.dirname(flatHtmlFile), { recursive: true });
      fs.writeFileSync(flatHtmlFile, renderedPage, 'utf8');
      fs.mkdirSync(path.dirname(dirIndexFile), { recursive: true });
      fs.writeFileSync(dirIndexFile, renderedPage, 'utf8');
      console.log(`[prerender] ${route} -> ${path.relative(ROOT, flatHtmlFile)} & ${path.relative(ROOT, dirIndexFile)} (${Buffer.byteLength(renderedPage, 'utf8')} bytes)`);
    }
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
