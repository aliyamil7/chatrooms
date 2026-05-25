import { Router } from "@vaadin/router";
import styles from "../styles/welcome.css?inline";

export function initWelcome() {
  class WelcomeComponent extends HTMLElement {
    connectedCallback() {
      this.render();
    }

    render() {
      this.innerHTML = `
        <div class="wrapper">
          <div class="card">
            <div class="header"></div>
            <div class="content">
              <h1 class="header-welcome">Bienvenido</h1>
              <label class="label-welcome">Tu nombre</label>
              <input class="input-welcome" type="text" />
              <button class="button-welcome">Comenzar</button>
            </div>
          </div>
        </div>
      `;

      const button = this.querySelector(".button-welcome") as HTMLButtonElement;
      const input = this.querySelector(".input-welcome") as HTMLInputElement;

      button.addEventListener("click", () => {
        const nombre = input.value.trim();

        if (!nombre) {
          alert("Poné un nombre");
          return;
        }

        localStorage.setItem("nombre", nombre);
        Router.go("/chat");
      });

      const style = document.createElement("style");
      style.textContent = styles;

      this.appendChild(style);
    }
  }

  customElements.define("welcome-component", WelcomeComponent);
}
