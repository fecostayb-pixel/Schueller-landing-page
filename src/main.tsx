import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initAnalytics } from './utils/analytics';
import './styles/index.css';

initAnalytics();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const appTree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const normalizeRoute = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

const prerenderRoute = rootElement.dataset.prerenderRoute;
const currentRoute = normalizeRoute(window.location.pathname);

const canHydrate =
  Boolean(prerenderRoute) &&
  prerenderRoute !== '__PRERENDER_ROUTE__' &&
  normalizeRoute(prerenderRoute as string) === currentRoute &&
  rootElement.innerHTML.trim().length > 0 &&
  !rootElement.innerHTML.includes('<!--SSR_OUTLET-->');

if (canHydrate) {
  ReactDOM.hydrateRoot(rootElement, appTree);
} else {
  ReactDOM.createRoot(rootElement).render(appTree);
}
