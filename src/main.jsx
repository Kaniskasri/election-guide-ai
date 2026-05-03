import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { AppProvider } from './context/AppContext';

const root = ReactDOM.createRoot(document.getElementById('root'));

try {
  root.render(
    <React.StrictMode>
      <AppProvider>
        <App />
      </AppProvider>
    </React.StrictMode>,
  );
} catch (error) {
  console.error("Critical Render Error:", error);
  document.getElementById('root').innerHTML = `
    <div style="padding: 20px; color: white; background: #0d0d1a; height: 100vh;">
      <h1>Something went wrong</h1>
      <p>${error.message}</p>
      <button onclick="location.reload()">Reload Page</button>
    </div>
  `;
}
