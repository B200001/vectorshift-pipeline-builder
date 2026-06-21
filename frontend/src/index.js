// index.js
// This is the entry point — the very first file that runs in the browser.
// Its job is to put our React app onto the web page.

import React from 'react';
// ReactDOM is the bridge between React and the actual browser page (the DOM).
import ReactDOM from 'react-dom/client';
// Global styles for the whole app.
import './index.css';
// Our top-level component.
import App from './App';

// Find the <div id="root"> in index.html and tell React to render inside it.
const root = ReactDOM.createRoot(document.getElementById('root'));
// Draw the App on the screen.
root.render(
  // StrictMode is a dev-only helper that warns about common mistakes. It adds no UI.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
