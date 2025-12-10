const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = 'en-US';
recognition.interimResults = false;
recognition.maxAlternatives = 1;

function startListening() {
  recognition.start();
}

recognition.onresult = function (event) {
  const userInput = event.results[0][0].transcript;
  displayMessage("You: " + userInput, "user");

  fetch("http://localhost:5000/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: userInput }),
  })
    .then((res) => res.json())
    .then((data) => {
      const botResponse = data.response;
      displayMessage("Bot: " + botResponse, "bot");
      speak(botResponse);
    })
    .catch((err) => {
      console.error(err);
      displayMessage("Bot: Something went wrong.", "bot");
    });
};

recognition.onerror = function (event) {
  console.error("Speech recognition error", event.error);
};

function speak(text) {
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);
  synth.speak(utter);
}

function displayMessage(text, sender) {
  const chat = document.getElementById("chat");
  const p = document.createElement("p");
  p.textContent = text;
  p.className = sender;
  chat.appendChild(p);
  chat.scrollTop = chat.scrollHeight;
}
