document.getElementById("chatBtn").addEventListener("click", function () {
    document.getElementById("chatContainer").style.display = "block";
});

document.getElementById("closeBtn").addEventListener("click", function () {
    document.getElementById("chatContainer").style.display = "none";
});

document.getElementById("sendBtn").addEventListener("click", function () {
    let userInput = document.getElementById("userInput").value;
    if (userInput.trim() !== "") {
        let chatBody = document.getElementById("chatBody");
        let userMessage = document.createElement("div");
        userMessage.innerHTML = `<strong>You:</strong> ${userInput}`;
        chatBody.appendChild(userMessage);
        document.getElementById("userInput").value = "";
        chatBody.scrollTop = chatBody.scrollHeight;
    }
});
