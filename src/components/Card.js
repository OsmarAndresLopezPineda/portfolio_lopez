export class Card {
  constructor(data, config) {
    this._data = data;
    this._templateSelector = config.template;
    this._iconPath = config.iconPath;
  }
  // Clona la plantilla y devuelve el elemento .card
  _getTemplate() {
    return document
      .querySelector(this._templateSelector)
      .content.querySelector(".card")
      .cloneNode(true);
  }

  // Asignamos la información de contacto a la tarjeta
  _setCardInfo() {
    const { name, icon, data, href } = this._data;

    this._iconElement.src = `${this._iconPath}${icon}`;
    this._iconElement.alt = `${name} Icon`;

    this._titleElement.textContent = name;
    this._dataElement.textContent = data;
    this._linkElement.href = href;
    this._linkElement.setAttribute("aria-label", `Open ${name}`);

    this._cardElement.classList.add(`card--${name.toLowerCase()}`);
  }

  // Copia el dato al portapapeles y muestra el mensaje
  async _handleCopy() {
    const { name, data } = this._data;

    try {
      await navigator.clipboard.writeText(data);
      this._messageElement.textContent = `${name} copied to the clipboard`;
    } catch (error) {
      this._messageElement.textContent = `Failed to copy ${name}`;
    }

    this._messageElement.style.display = "block";

    clearTimeout(this._messageTimeout);
    this._messageTimeout = setTimeout(() => {
      this._messageElement.style.display = "none";
    }, 2000);
  }

  _setEventListeners() {
    this._cardElement.addEventListener("click", () => this._handleCopy());
  }

  // Crea la tarjeta, guarda sus elementos y la devuelve lista
  getCardElement() {
    this._cardElement = this._getTemplate();
    this._iconElement = this._cardElement.querySelector(".card__icon");
    this._titleElement = this._cardElement.querySelector(".card__title");
    this._dataElement = this._cardElement.querySelector(".card__data");
    this._messageElement = this._cardElement.querySelector(
      ".card__data-message",
    );
    this._linkElement = this._cardElement.querySelector(".card__link");

    this._setCardInfo();
    this._setEventListeners();

    return this._cardElement;
  }
}
