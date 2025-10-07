const chatBox = document.getElementById("chatBox");
const input = document.getElementById("messageInput");

function sendMessage() {
  const msg = input.value.trim();
  if (msg === "") return;

  // Add user message
  const userMsg = document.createElement("div");
  userMsg.className = "message sent";
  userMsg.textContent = msg;
  chatBox.appendChild(userMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Auto reply (simulate received message)
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "message received";
    botMsg.textContent = "Bot: " + randomReply();
    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);
}

function randomReply() {
  const replies = [
    "Hi there! 😊",
    "How can I help you?",
    "Nice to meet you!",
    "Tell me more...",
    "That's interesting!",
    "Okay, got it!"
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}