const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const newChat = document.getElementById("newChat");

let chatHistory = [];

function addMessage(text, sender) {

    const welcome = document.querySelector(".welcome");

    if (welcome) welcome.remove();

    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

    return message;
}

async function sendMessage() {

    const text = userInput.value.trim();

    if (!text || sendBtn.disabled) return;

    addMessage(text, "user");

    userInput.value = "";

    sendBtn.disabled = true;

    const loading = addMessage("Mitra AI is thinking...", "bot");

    try {

        const response = await fetch("/.netlify/functions/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: text,
                history: chatHistory
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        loading.textContent = data.reply;

        chatHistory.push(
            { role: "user", parts: [{ text: text }] },
            { role: "model", parts: [{ text: data.reply }] }
        );

    } catch (error) {

        loading.textContent = "Error: " + error.message;

    }

    sendBtn.disabled = false;

    userInput.focus();
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

newChat.addEventListener("click", function() {

    messages.innerHTML = `
        <div class="welcome">
            <h1>Hello! 👋</h1>
            <h2>I'm Mitra AI</h2>
            <p>Your personal AI assistant. Ask me anything!</p>
        </div>
    `;

    chatHistory = [];

});
