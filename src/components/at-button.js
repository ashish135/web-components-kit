const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: inline-block;
    }

    :host([hidden]) {
      display: none;
    }

    :host([full-width]) {
      display: block;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-sizing: border-box;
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
      outline: 2px solid var(--at-focus, #2563eb);
      outline-offset: 4px;
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Variants */

    :host([variant="outline"]) button {
      background: transparent;
      border-color: var(--at-primary, #2563eb);
      color: var(--at-primary, #2563eb);
    }

    :host([variant="outline"]) button:hover:not(:disabled) {
      background: var(--at-outline-hover, #eff6ff);
    }

    :host([variant="danger"]) button {
      background: var(--at-danger, #dc2626);
      color: var(--at-on-danger, #ffffff);
    }

    :host([variant="danger"]) button:hover:not(:disabled) {
      background: var(--at-danger-hover, #b91c1c);
    }

    :host([variant="ghost"]) button {
      background: transparent;
      color: var(--at-primary, #2563eb);
    }

    :host([variant="ghost"]) button:hover:not(:disabled) {
      background: var(--at-outline-hover, #eff6ff);
    }

    /* Sizes */

    :host([size="small"]) button {
      padding: 8px 16px;
      font-size: 12px;
    }

    :host([size="large"]) button {
      padding: 16px 32px;
      font-size: 18px;
    }

    :host([full-width]) button {
      width: 100%;
    }

    /* Loading spinner */

    .spinner {
      display: none;
      width: 14px;
      height: 14px;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }

    :host([loading]) .spinner {
      display: inline-block;
    }

    :host([loading]) slot[name="icon"] {
      display: none;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }

      .spinner {
        animation: none;
      }
    }
  </style>

  <button part="button" type="button">
    <span
      class="spinner"
      part="spinner"
      aria-hidden="true"
    ></span>

    <slot name="icon"></slot>

    <span part="label">
      <slot>Button</slot>
    </span>
  </button>
`;

class ATButton extends HTMLElement {
  #button;

  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.appendChild(
      template.content.cloneNode(true)
    );

    this.#button = this.shadowRoot.querySelector("button");
  }

  static get observedAttributes() {
    return ["disabled", "loading"];
  }

  // Variant property

  get variant() {
    return this.getAttribute("variant") || "primary";
  }

  set variant(value) {
    const variants = ["primary", "outline", "danger", "ghost"];

    this.setAttribute(
      "variant",
      variants.includes(value) ? value : "primary"
    );
  }

  // Size property

  get size() {
    return this.getAttribute("size") || "medium";
  }

  set size(value) {
    const sizes = ["small", "medium", "large"];

    this.setAttribute(
      "size",
      sizes.includes(value) ? value : "medium"
    );
  }

  // Disabled property

  get disabled() {
    return this.hasAttribute("disabled");
  }

  set disabled(value) {
    this.toggleAttribute("disabled", Boolean(value));
  }

  // Loading property

  get loading() {
    return this.hasAttribute("loading");
  }

  set loading(value) {
    this.toggleAttribute("loading", Boolean(value));
  }

  // Full width property

  get fullWidth() {
    return this.hasAttribute("full-width");
  }

  set fullWidth(value) {
    this.toggleAttribute("full-width", Boolean(value));
  }

  // Lifecycle methods

  connectedCallback() {
    this.#button.addEventListener(
      "click",
      this.#handleClick
    );

    this.#updateUI();
  }

  disconnectedCallback() {
    this.#button.removeEventListener(
      "click",
      this.#handleClick
    );
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;

    this.#updateUI();
  }

  // Private methods

  #updateUI() {
    this.#button.disabled = this.disabled || this.loading;

    this.#button.setAttribute(
      "aria-busy",
      String(this.loading)
    );
  }

  #handleClick = () => {
    if (this.disabled || this.loading) return;

    this.dispatchEvent(
      new CustomEvent("at-click", {
        detail: {
          variant: this.variant,
          size: this.size
        },
        bubbles: true,
        composed: true
      })
    );
  };

  // Public methods

  focus(options) {
    this.#button.focus(options);
  }

  blur() {
    this.#button.blur();
  }

  click() {
    this.#button.click();
  }
}

if (!customElements.get("at-button")) {
  customElements.define("at-button", ATButton);
}

export default ATButton;