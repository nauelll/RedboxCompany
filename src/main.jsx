import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const root = createRoot(document.getElementById("root"));

function renderApp(component) {
  root.render(
    <StrictMode>
      {component}
    </StrictMode>
  );
}

if (window.location.pathname.startsWith("/admin")) {
  import("./admin/AdminApp.jsx")
    .then(({ default: AdminApp }) => {
      renderApp(<AdminApp />);
    })
    .catch((error) => {
      console.error("Gagal memuat halaman admin:", error);
      document.getElementById("root").textContent =
        "Halaman admin gagal dimuat. Periksa konfigurasi dan koneksi.";
    });
} else {
  renderApp(<App />);
}
