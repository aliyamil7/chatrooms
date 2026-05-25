import styles from "../styles/chat.css?inline";
import { db } from "../db.ts";
import { ref, push, onValue } from "firebase/database";

export function initChat() {
  class ChatComponent extends HTMLElement {
    connectedCallback() {
      this.render();
      this.initFirebase();
    }

    render() {
      this.innerHTML = `
        <div class="chat-container">
          <h1>Chat</h1>

          <div class="messages"></div>

          <form class="form">
            <input type="text" name="message" placeholder="Escribí algo..." />
            <button>Enviar</button>
          </form>
        </div>
      `;

      const form = this.querySelector(".form") as HTMLFormElement;

      form.addEventListener("submit", (e: any) => {
        e.preventDefault();

        const input = e.target.message;
        const value = input.value;

        if (!value) return;

        // 👉 traer nombre del usuario
        const nombre = localStorage.getItem("nombre");

        // 👉 guardar en Firebase
        const messagesRef = ref(db, "messages");

        push(messagesRef, {
          text: value,
          user: nombre,
        });

        input.value = "";
      });

      const style = document.createElement("style");
      style.textContent = styles;

      this.appendChild(style);
    }

    initFirebase() {
      const messagesRef = ref(db, "messages");

      onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();

        const container = this.querySelector(".messages") as HTMLElement;
        container.innerHTML = "";

        if (!data) return;

        // 👉 mi nombre
        const myName = localStorage.getItem("nombre");

        for (const key in data) {
          const msg = data[key];

          const el = document.createElement("div");
          el.textContent = msg.text;
          el.classList.add("message");

          // 👉 diferenciar mensajes
          if (msg.user === myName) {
            el.classList.add("mine");
          } else {
            el.classList.add("other");
          }

          container.appendChild(el);
        }
      });
    }
  }

  customElements.define("chat-component", ChatComponent);
}
