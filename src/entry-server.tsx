import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { FLAGSHIP_MODELS, getProductBySlug } from './data/products';
import {
  getGoogleRedirectSeoMeta,
  getHomeSeoMeta,
  getProductSeoMeta,
  PageSeoMeta,
} from './data/seo';

export interface PrerenderResult {
  html: string;
  meta: PageSeoMeta;
}

export function getPrerenderRoutes(): string[] {
  return ['/', '/google', ...FLAGSHIP_MODELS.map((model) => `/produtos/${model.slug}`)];
}

export function render(url: string): PrerenderResult {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );

  let meta: PageSeoMeta;
  if (url === '/google' || url === '/google/') {
    meta = getGoogleRedirectSeoMeta();
  } else if (url.startsWith('/produtos/')) {
    const slug = url.replace('/produtos/', '').replace(/\/$/, '');
    const product = getProductBySlug(slug);
    meta = product ? getProductSeoMeta(product) : getHomeSeoMeta();
  } else {
    meta = getHomeSeoMeta();
  }

  return { html, meta };
}
