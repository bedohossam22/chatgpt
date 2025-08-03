
const chatBox = document.getElementById("chat-box");
const inputField = document.getElementById("user-input");

let messages = [
    { role: "system", content: "You are a helpful assistant." }
];

// Add message to UI
function addMessage(role, content) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", role);
    messageDiv.textContent = content;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Handle send
async function sendMessage() {
    const userInput = inputField.value.trim();
    if (!userInput) return;

    addMessage("user", userInput);
    messages.push({ role: "user", content: userInput });
    inputField.value = "";

    // Show typing placeholder
    const typingPlaceholder = document.createElement("div");
    typingPlaceholder.classList.add("message", "assistant");
    typingPlaceholder.textContent = "Typing...";
    chatBox.appendChild(typingPlaceholder);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: messages
            })
        });

        const data = await response.json();
        const reply = data.choices[0].message.content;

        // Replace typing... with real response
        chatBox.removeChild(typingPlaceholder);
        addMessage("assistant", reply);
        messages.push({ role: "assistant", content: reply });

    } catch (err) {
        chatBox.removeChild(typingPlaceholder);
        addMessage("assistant", "Error: Failed to get response.");
        console.error("API Error", err);
    }
}

// Press Enter to send
inputField.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// Start new chat
function startNewChat() {
    messages = [{ role: "system", content: "You are a helpful assistant." }];
    chatBox.innerHTML = "";
    inputField.value = "";
}
