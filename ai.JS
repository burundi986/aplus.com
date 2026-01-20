const API_KEY = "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"; // 🔒 Replace this with your real key
const chatContainer = document.getElementById("chat-container");

async function sendMessage() {
  const input = document.getElementById("userInput");
  const userText = input.value.trim();
  if (userText === "") return;

  // Display user message
  addMessage(userText, "user");
  input.value = "";

  // Show "thinking..."
  const thinkingMsg = addMessage("Thinking...", "bot");

  // Fetch AI response
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: userText }],
    }),
  });

  const data = await response.json();
  const aiText = data.choices[0].message.content;

  // Replace "thinking..." with AI response
  thinkingMsg.innerText = aiText;
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.innerText = text;
  chatContainer.appendChild(message);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return message;
}