import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.css'
import { Layout } from './components/Layout'


export const App = () => {
  const container = document.getElementById('root');
  
  // Safety check: ensure the root div actually exists
  if (container) {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <Layout />
      </React.StrictMode>
    );
  }
};

export default App;

d// Check if the DOM is ready BEFORE initializing React
if (document.readyState !== 'loading') {
  renderApp();
} else {
  // Wait for the DOM to be ready, then render
  document.addEventListener('DOMContentLoaded', renderApp);
}
