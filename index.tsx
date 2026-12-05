
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Find the HTML element where the React app will live
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Create the React root and render the App component
// React.StrictMode helps find common bugs during development
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
