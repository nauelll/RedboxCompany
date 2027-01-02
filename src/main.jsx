import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

function renderApp(component) {
  root.render(
    <StrictMode>
      {component}
    </StrictMode>
  );
}

if (window.location.pathname.startsWith("/admin")) {
  rootElement.textContent = "Memuat REDBOX Admin...";

  import("./admin/AdminApp.jsx")
    .then(({ default: AdminApp }) => {
      renderApp(<AdminApp />);
    })
    .catch((error) => {
      console.error("Admin loading error:", error);

      rootElement.innerHTML = "";

      const panel = document.createElement("div");
      panel.style.cssText =
        "padding:24px;font-family:Arial;color:#b91c1c;background:#fff;min-height:100vh;";

      const title = document.createElement("h2");
      title.textContent = "REDBOX Admin Error";

      const detail = document.createElement("pre");
      detail.style.cssText =
        "white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;";
      detail.textContent = error?.stack || error?.message || String(error);

      panel.append(title, detail);
      rootElement.appendChild(panel);
    });
} else {
  renderApp(<App />);
}
