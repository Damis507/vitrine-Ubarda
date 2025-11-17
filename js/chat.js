    // Base de connaissances en JSON
const chatbotKnowledge = {
"salutations": {
    "keywords": ["bonjour", "salut", "hello", "hey", "coucou"],
    "responses": [
        "Bonjour ! Comment allez-vous aujourd'hui ? 😊",
        "Salut ! Ravi de vous voir ! Comment puis-je vous aider ?",
        "Hello ! Quelle belle journée pour discuter ! 🌟"
    ],
    "quickReplies": ["Qui es-tu ?", "Que peux-tu faire ?", "Aide-moi"]
},
"presentation": {
    "keywords": ["qui es-tu", "qui es tu", "présentation", "presentation", "c'est quoi", "ton nom"],
    "responses": [
        "Je suis un assistant virtuel créé pour vous aider ! Je peux répondre à vos questions et discuter avec vous. 🤖"
    ],
    "quickReplies": ["Que peux-tu faire ?", "Aide-moi", "Merci"]
},
"capacites": {
    "keywords": ["que peux-tu faire", "capacités", "capacites", "aide", "fonctions", "aider"],
    "responses": [
        "Je peux répondre à vos questions, discuter avec vous, et vous fournir des informations utiles ! N'hésitez pas à me poser des questions. 💡"
    ],
    "quickReplies": ["Météo", "Heure", "Merci"]
},
"meteo": {
    "keywords": ["météo", "meteo", "temps", "température", "temperature"],
    "responses": [
        "Je suis désolé, je n'ai pas accès aux données météo en temps réel. Mais il fait toujours beau quand on discute ensemble ! ☀️"
    ],
    "quickReplies": ["Heure", "Merci", "Autre chose"]
},
"heure": {
    "keywords": ["heure", "quelle heure", "temps qu'il est"],
    "responses": [
        `Il est actuellement ${new Date().toLocaleTimeString('fr-FR')} ⏰`
    ],
    "quickReplies": ["Date", "Merci", "Autre chose"]
},
"date": {
    "keywords": ["date", "quel jour", "aujourd'hui"],
    "responses": [
        `Nous sommes le ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`
    ],
    "quickReplies": ["Heure", "Merci", "Autre chose"]
},
"remerciement": {
    "keywords": ["merci", "thanks", "thank you", "super", "cool", "génial", "genial"],
    "responses": [
        "De rien ! C'est toujours un plaisir de vous aider ! 😊",
        "Avec plaisir ! N'hésitez pas si vous avez d'autres questions ! 🌟",
        "Je suis là pour ça ! Bonne journée ! ✨"
    ],
    "quickReplies": ["Au revoir", "Autre question"]
},
"aurevoir": {
    "keywords": ["au revoir", "bye", "à bientôt", "a bientot", "salut", "ciao"],
    "responses": [
        "Au revoir ! À très bientôt ! 👋",
        "Bonne journée ! Revenez quand vous voulez ! 😊",
        "À plus tard ! Prenez soin de vous ! 🌈"
    ]
}
};

const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const chatButton = document.getElementById('chatButton');
const chatContainer = document.getElementById('chatContainer');
const notificationBadge = document.getElementById('notificationBadge');

let isChatOpen = false;
let hasNewMessage = true;

// Fonction pour ouvrir/fermer le chat
function toggleChat() {
isChatOpen = !isChatOpen;

if (isChatOpen) {
    chatContainer.classList.add('active');
    chatButton.classList.add('active');
    notificationBadge.style.display = 'none';
    hasNewMessage = false;
    userInput.focus();
} else {
    chatContainer.classList.remove('active');
    chatButton.classList.remove('active');
}
}

// Afficher notification
function showNotification() {
if (!isChatOpen && !hasNewMessage) {
    notificationBadge.style.display = 'flex';
    hasNewMessage = true;
}
}

function addMessage(content, isBot = false, quickReplies = []) {
const messageDiv = document.createElement('div');
messageDiv.className = `message ${isBot ? 'bot' : 'user'}`;

const contentDiv = document.createElement('div');
contentDiv.className = 'message-content';
contentDiv.textContent = content;

messageDiv.appendChild(contentDiv);
chatMessages.appendChild(messageDiv);

if (quickReplies.length > 0) {
    const repliesDiv = document.createElement('div');
    repliesDiv.className = 'quick-replies';
    
    quickReplies.forEach(reply => {
        const btn = document.createElement('button');
        btn.className = 'quick-reply-btn';
        btn.textContent = reply;
        btn.onclick = () => {
            userInput.value = reply;
            sendMessage();
        };
        repliesDiv.appendChild(btn);
    });
    
    messageDiv.appendChild(repliesDiv);
}

chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
const indicator = document.createElement('div');
indicator.className = 'message bot';
indicator.innerHTML = `
    <div class="typing-indicator active">
        <span></span>
        <span></span>
        <span></span>
    </div>
`;
indicator.id = 'typingIndicator';
chatMessages.appendChild(indicator);
chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
const indicator = document.getElementById('typingIndicator');
if (indicator) indicator.remove();
}

function getBotResponse(userMessage) {
const lowerMessage = userMessage.toLowerCase();

for (const [category, data] of Object.entries(chatbotKnowledge)) {
    for (const keyword of data.keywords) {
        if (lowerMessage.includes(keyword)) {
            const responses = data.responses;
            const response = responses[Math.floor(Math.random() * responses.length)];
            return {
                response: response,
                quickReplies: data.quickReplies || []
            };
        }
    }
}

return {
    response: "Je ne suis pas sûr de comprendre. Pouvez-vous reformuler votre question ? 🤔",
    quickReplies: ["Qui es-tu ?", "Que peux-tu faire ?", "Aide-moi"]
};
}

function sendMessage() {
const message = userInput.value.trim();

if (message === '') return;

addMessage(message, false);
userInput.value = '';

showTypingIndicator();

setTimeout(() => {
    removeTypingIndicator();
    const botReply = getBotResponse(message);
    addMessage(botReply.response, true, botReply.quickReplies);
    showNotification();
}, 1000 + Math.random() * 1000);
}

userInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter') {
    sendMessage();
}
});

// Message de bienvenue avec suggestions
setTimeout(() => {
addMessage("Voici quelques choses que vous pouvez me demander :", true, [
    "Qui es-tu ?",
    "Quelle heure est-il ?",
    "Quelle est la date ?"
]);
}, 1000);