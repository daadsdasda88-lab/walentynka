let messageIndex = 0;

const messages = [
  "Na pewno nie? 🤔",
  "Zastanów się jeszcze 🥺",
  "No weź, proszę 💔",
  "Serio mówisz NIE? 😭",
  "Ostatnia szansa 😳"
];

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  // zmiana tekstu przycisku NIE
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // powiększanie przycisku TAK
  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );

  yesButton.style.fontSize = `${currentSize * 1.4}px`;
}

function handleYesClick() {
  document.body.innerHTML = `
    <div style="
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #ff9a9e, #fad0c4);
      font-family: Arial, sans-serif;
    ">
      <h1>WIEDZIAŁEM!!! 💖💖💖<br>Jesteś moją walentynką 😍</h1>
    </div>
  `;
}