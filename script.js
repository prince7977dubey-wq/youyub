const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");
const emojiBtn = document.getElementById("emojiBtn");
const emojiBox = document.getElementById("emojiBox");
const imageInput = document.getElementById("imageInput");
const voiceBtn = document.getElementById("voiceBtn");

// Send Text Message

function sendMessage() {

    const text = messageInput.value.trim();

    if(text === "") return;

    const msg = document.createElement("div");
    msg.classList.add("message","sent");

    msg.innerHTML = `
        ${text}
        <br>
        <small>${new Date().toLocaleTimeString()}</small>
    `;

    chatBox.appendChild(msg);

    chatBox.scrollTop = chatBox.scrollHeight;

    messageInput.value = "";

    // Auto Reply

    setTimeout(() => {

        const reply = document.createElement("div");

        reply.classList.add("message","received");

        reply.innerHTML = `
            Message Received ✅
            <br>
            <small>${new Date().toLocaleTimeString()}</small>
        `;

        chatBox.appendChild(reply);

        chatBox.scrollTop = chatBox.scrollHeight;

    },1000);
}

sendBtn.addEventListener("click",sendMessage);

messageInput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        sendMessage();
    }
});

// Emoji

emojiBtn.addEventListener("click",()=>{

    emojiBox.style.display =
    emojiBox.style.display === "block"
    ? "none"
    : "block";

});

emojiBox.addEventListener("click",(e)=>{

    if(e.target.textContent){
        messageInput.value += e.target.textContent;
    }

});

// Image Upload

imageInput.addEventListener("change",(e)=>{

    const file = e.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(event){

        const msg = document.createElement("div");

        msg.classList.add("message","sent");

        msg.innerHTML = `
            <img src="${event.target.result}">
        `;

        chatBox.appendChild(msg);

        chatBox.scrollTop = chatBox.scrollHeight;
    };

    reader.readAsDataURL(file);
});

// Voice Recognition

if('webkitSpeechRecognition' in window){

    const recognition = new webkitSpeechRecognition();

    voiceBtn.addEventListener("click",()=>{

        recognition.start();

    });

    recognition.onresult = function(event){

        messageInput.value =
        event.results[0][0].transcript;

    };
}const addChatBtn = document.getElementById("addChat");

addChatBtn.addEventListener("click", () => {

    const name = prompt("Enter chat name:");

    if (!name) return;

    const chat = document.createElement("div");
    chat.classList.add("chat");

    chat.innerHTML = `
        <img src="https://i.pravatar.cc/40?u=${name}">
        <div>
            <h4>${name}</h4>
            <p>New Chat</p>
        </div>
    `;

    document.querySelector(".chat-list").appendChild(chat);
});