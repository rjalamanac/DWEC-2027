import {
  ABECEDARIO,
  DOUBLE_POINTS,
  ENTER_KEY,
  MAX_HEIGHT_WORD,
  TIMER_CREATION,
  TIMER_MOVE,
} from "./contants.js";

document
  .getElementById("inputWord")
  .addEventListener("keydown", comprobarWords);

function comprobarWords(event) {
  if (event.key === ENTER_KEY) {
    const arraySpan = document.getElementsByTagName("span");
    for (let index = 0; index < arraySpan.length; index++) {
      if (arraySpan[index].textContent === event.target.value) {
        let contadorNumber = Number.parseInt(
          document.getElementById("idPoints").textContent,
        );

        contadorNumber = arraySpan[index].esDoublePoints
          ? contadorNumber + 2
          : contadorNumber + 1;
        document.getElementById("idPoints").textContent = contadorNumber;
        arraySpan[index].remove();
        event.target.value = "";
      }
    }
  }
}

setInterval(() => {
  let newSpan = document.createElement("span");
  newSpan.textContent = createRandomText();
  moveSpanRandomPosition(newSpan);
  document.getElementsByTagName("main")[0].appendChild(newSpan);
  newSpan.addEventListener("click", setSumarDosVeces);
  setInterval(() => {
    moveSpanDown(newSpan);
    comprobarFinWord(newSpan);
  }, TIMER_MOVE);
}, TIMER_CREATION);

function setSumarDosVeces(event) {
  event.target.esDoublePoints = true;
}
function createRandomText() {
  let wordLength = Math.round(Math.random() * 8) + 1;
  let newWord = "";
  for (let index = 0; index < wordLength; index++) {
    newWord +=
      ABECEDARIO[
        Math.min(
          Math.round(ABECEDARIO.length * Math.random()),
          ABECEDARIO.length - 1,
        )
      ];
  }
  return newWord;
}
function moveSpanRandomPosition(span) {
  let witdh = Math.round(Math.random() * 80);
  let height = 0;
  span.style = `TOP:${height}vh;LEFT:${witdh}vw;`;
}

function moveSpanDown(span) {
  if (span.style.length === 0) {
    span.style = `TOP:5vh;`;
    return;
  }
  let currentHeight = Number.parseInt(
    span.style.top.substring(0, span.style.top.length - 2),
  );

  let currentLeft = Number.parseInt(
    span.style.left.substring(0, span.style.left.length - 2),
  );

  currentHeight += 5;
  span.style = `TOP:${currentHeight}vh;;LEFT:${currentLeft}vw;`;
}

function comprobarFinWord(span) {
  let currentHeight = Number.parseInt(
    span.style.top.substring(0, span.style.top.length - 2),
  );

  if (currentHeight === MAX_HEIGHT_WORD) {
    span.remove();
    let contadorNumber = Number.parseInt(
      document.getElementById("idVidas").textContent,
    );
    contadorNumber--;
    if (contadorNumber === 0) {
      alert("YOU LOOSE");
    }
    localStorageSavePoint();
    document.getElementById("idVidas").textContent = contadorNumber;
  }
}
function localStorageSavePoint() {
  let lastScore = Number.parseInt(
    document.getElementById("idPoints").textContent,
  );
  localStorage.setItem("lastScore", lastScore);
  if (Number.parseInt(localStorage.getItem("bestScore")) < lastScore) {
    localStorage.setItem("bestScore", lastScore);
  }
}
