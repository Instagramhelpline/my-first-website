const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const newChat = document.getElementById("newChat");

// Add message to chat
function addMessage(text, sender) {

    const welcome = document.querySelector(".welcome");

    if (welcome) {
        welcome.remove();
    }

    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}

// Send message
async function sendMessage() {

    const text = userInput.value.trim();

    if (text === "") return;

    addMessage(text, "user");

    userInput.value = "";

    addMessage("Mitra AI is thinking...", "bot");
}

// Button click
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// New chat
newChat.addEventListener("click", function() {

    messages.innerHTML = `
        <div class="welcome">
            <h1>Hello! 👋</h1>
            <h2>I'm Mitra AI</h2>
            <p>Your personal AI assistant. Ask me anything!</p>
        </div>
    `;

});
