// React entrypoint (Vite loads this from `index.html`).
//
// In development we wrap in <React.StrictMode> to help catch unsafe patterns.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
