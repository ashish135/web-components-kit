const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: inline-block;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 24px;
      border: 1px solid transparent;
      border-radius: var(--at-radius, 8px);
      background: var(--at-primary, #2563eb);
      color: var(--at-on-primary, #ffffff);
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    button:hover:not(:disabled) {
      background: var(--at-primary-hover, #1d4ed8);
    }

    button:focus-visible {
      outline: 2px solid var(--at-primary, #2563eb);
      outline-offset: 4px;
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    :host([variant="outline"]) button {
      background: transparent;
      border-color: var(--at-primary, #2563eb);
      color: var(--at-primary, #2563eb);
    }

    :host([variant="outline"]) button:hover:not(:disabled) {
      background: var(--at-outline-hover, #eff6ff);
    }
  </style>

  <button part="button" type="button">
    <slot name="icon"></slot>
    <slot>Button</slot>
  </button>
`;

class ATButton extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.appendChild(
      template.content.cloneNode(true)
    );
  }
}

customElements.define("at-button", ATButton);

export default ATButton;