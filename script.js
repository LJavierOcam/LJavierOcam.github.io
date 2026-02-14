const btnDecirNo = document.querySelector("#btnNo");
const btnDecirSi = document.querySelector("#btnYes");

let fontSize = 2.0;

let mensajes = [
  "¿Realmente estás segura? 🤨",
  "Piénsalo bien 🤔💭",
  "Te dije que lo pensaras más detenidamente 🧐",
  "Cambiar de decisión está bien 🔄😊",
  "Mira el otro botón, di que sí :D 👉😏",
  "No seas así 😢🥺",
  "Prometo que el 'sí' es mejor opción 😉✨",
  "¿Y si lo reconsideras? 🤔💞",
  "El botón de 'sí' se siente solito 🥹💔",
  "Creo que te equivocaste de botón 👀",
  "Dale una oportunidad al 'sí' 🌟💘",
  "Confía en tu corazón 💖✨",
  "Última oportunidad para elegir bien ⏳",
  "Yo sé que quieres decir que sí 😌💫",
  "El universo quiere que presiones 'sí' 🌌",
];

btnDecirNo.addEventListener("click", () => {
  fontSize += 0.5;
  btnDecirSi.style.fontSize = `${fontSize}rem`;

  const indiceRandom = Math.floor(Math.random() * mensajes.length);
  btnDecirNo.textContent = mensajes[indiceRandom];
});

btnDecirSi.addEventListener("click", () => {
  document.querySelector("#message").style.display = "flex";
});

//botón mensaje
const btnVerCarta = document.querySelector("#btnVerCarta");

btnVerCarta.addEventListener("click", () => {
  document.querySelector(".contenedorLetter").style.display = "flex";
  document.querySelector("#message").style.display = "none";
});

//botón de la carta

const btnAbrirCarta = document.querySelector("#btnAbrir");
const btnCerrarCarta = document.querySelector("#btnCerrar");

btnCerrarCarta.disabled = true;

btnAbrirCarta.addEventListener("click", () => {
  const coverElement = document.querySelector(".cover");
  const paperElement = document.querySelector(".paper");

  coverElement.classList.remove("close-paper");
  coverElement.classList.add("open-cover");

  setTimeout(() => {
    paperElement.classList.add("open-paper");
    coverElement.style.zIndex = -1;
    btnCerrarCarta.disabled = false;
    btnAbrirCarta.disabled = true;
  }, 500);
});

btnCerrarCarta.addEventListener("click", () => {
  const coverElement = document.querySelector(".cover");
  const paperElement = document.querySelector(".paper");

  paperElement.classList.remove("open-paper");
  paperElement.classList.add("close-paper");

  setTimeout(() => {
    coverElement.style.zIndex = 0;
    coverElement.classList.remove("open-cover");
    btnCerrarCarta.disabled = true;
    btnAbrirCarta.disabled = false;
    paperElement.classList.remove("close-paper");
  }, 500);
});




