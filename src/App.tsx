import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { GoogleRedirectPage } from './pages/GoogleRedirectPage';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <HomePage />
          </Layout>
        }
      />
      <Route
        path="/produtos/:slug"
        element={
          <Layout>
            <ProductPage />
          </Layout>
        }
      />
      <Route path="/google" element={<GoogleRedirectPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
