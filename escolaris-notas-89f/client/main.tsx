import { createRoot } from "react-dom/client";
import App from "./App";
import "./global.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found in HTML");
}

createRoot(rootElement).render(<App />);
