import { contacts, contactConfig } from "../utils/constants.js";
import { Card } from "../components/Card.js";

// Obtenemos el contenedor de las tarjetas
const contactsContainer = document.querySelector(".contact");

// Creamos y renderizamos las tarjetas
contacts.forEach((contact) => {
  const card = new Card(contact, contactConfig);
  contactsContainer.append(card.getCardElement());
});
