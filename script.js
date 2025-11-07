// === ДОБАВЛЕНИЕ ОСНОВНЫХ ЭЛЕМЕНТОВ ===
document.documentElement.lang = "en";
document.title = "Choose Your Option";

const head = document.head;
const body = document.body;

// Добавляем стили
const style = document.createElement("style");
style.textContent = `
  body {
    font-family: 'Georgia', serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    margin: 0;
    background-color: #fff;
  }

  h1 {
    font-size: 2rem;
    margin-bottom: 0.3rem;
    color: #222;
  }

  p.subtitle {
    color: #999;
    font-size: 0.9rem;
    margin-bottom: 2rem;
  }

  .cards {
    display: flex;
    justify-content: center;
    align-items: stretch;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    width: 700px;
    max-width: 95%;
  }

  .card {
    flex: 1;
    padding: 3rem 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .card.freelancer {
    background: #fff;
  }

  .card.studio {
    background: #8b74d1;
    color: #fff;
  }

  .card h3 {
    letter-spacing: 2px;
    font-size: 0.75rem;
    text-transform: uppercase;
    color: #999;
    margin-bottom: 1rem;
  }

  .studio h3 {
    color: #f9c400;
  }

  .card h2 {
    font-size: 1.6rem;
    margin: 0.5rem 0;
  }

  .card p {
    font-size: 0.85rem;
    color: inherit;
    opacity: 0.7;
    margin-bottom: 2rem;
  }

  .button {
    border: 2px solid #f9c400;
    padding: 0.6rem 1.5rem;
    border-radius: 9999px;
    text-transform: uppercase;
    font-size: 0.8rem;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
    background: transparent;
    color: inherit;
  }

  .button:hover {
    background: #f9c400;
    color: #000;
  }
`;
head.append(style);

// === СОЗДАНИЕ СТРУКТУРЫ ===
const title = document.createElement("h1");
title.textContent = "Choose Your Option";

const subtitle = document.createElement("p");
subtitle.className = "subtitle";
subtitle.textContent = "But I must explain to you how all this mistaken idea of denouncing";

const cardsContainer = document.createElement("div");
cardsContainer.className = "cards";

// --- Карточка Freelancer ---
const freelancerCard = document.createElement("div");
freelancerCard.className = "card freelancer";

const freeHeader = document.createElement("h3");
freeHeader.textContent = "Freelancer";

const freeTitle = document.createElement("h2");
freeTitle.textContent = "Initially designed to";

const freeText = document.createElement("p");
freeText.textContent = "But I must explain to you how all this mistaken idea of denouncing";

const freeButton = document.createElement("button");
freeButton.className = "button";
freeButton.textContent = "Start here";

freelancerCard.append(freeHeader, freeTitle, freeText, freeButton);

// --- Карточка Studio ---
const studioCard = document.createElement("div");
studioCard.className = "card studio";

const studioHeader = document.createElement("h3");
studioHeader.textContent = "Studio";

const studioTitle = document.createElement("h2");
studioTitle.textContent = "Initially designed to";

const studioText = document.createElement("p");
studioText.textContent = "But I must explain to you how all this mistaken idea of denouncing";

const studioButton = document.createElement("button");
studioButton.className = "button";
studioButton.textContent = "Start here";

studioCard.append(studioHeader, studioTitle, studioText, studioButton);

// Добавляем карточки в контейнер
cardsContainer.append(freelancerCard, studioCard);

// Вставляем всё в body
body.append(title, subtitle, cardsContainer);
