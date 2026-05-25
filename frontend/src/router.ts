import { Router } from "@vaadin/router";
import { initWelcome } from "./pages/welcome";
import { initChat } from "./pages/chat";

initWelcome();
initChat();

const root = document.getElementById("root");

if (!root) {
  throw new Error("No se encontró el elemento #root");
}

// Crear router
const router = new Router(root);

// Definir rutas
router.setRoutes([
  { path: "/", component: "welcome-component" },
  { path: "/chat", component: "chat-component" },
]);
