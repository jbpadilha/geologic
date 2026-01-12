import React from 'react';
import { createRoot } from 'react-dom/client';
import { Layout } from "./components/Layout";

const initApplication = (): void => {

  const rootContainer = document.querySelector('.container');

  if (!rootContainer) {
    console.error('Failed to find the root element');
    return;
  }

  const root = createRoot(rootContainer);
  
  root.render(
    <React.StrictMode>
      <Layout />
    </React.StrictMode>
  );
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApplication);
} else {
  initApplication();
}