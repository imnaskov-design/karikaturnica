// AI Chatbot Logic
class ChatBot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.knowledgeBase = {
            greetings: ['здравей', 'здрасти', 'хей', 'добър ден', 'привет'],
            pricing: ['цена', 'цени', 'колко струва', 'колко е', 'стойност'],
            process: ['как работи', 'процес', 'как става', 'как се прави'],
            delivery: ['доставка', 'изпращане', 'получаване', 'колко време'],
            changes: ['промени', 'корекции', 'ревизия', 'промяна'],
            photos: ['снимки', 'снимка', 'качество', 'лоши снимки'],
            occasions: ['повод', 'подарък', 'рожден ден', 'сватба'],
            templates: ['готови фонове', 'шаблони', 'готови дизайни']
        };

        this.init();
    }

    init() {
        this.createChatWidget();
        this.attachEventListeners();
        this.addWelcomeMessage();
    }

    createChatWidget() {
        const widget = document.createElement('div');
        widget.className = 'chatbot-container';
        widget.innerHTML = `
            <div class="chat-window" id="chatWindow">
                <div class="chat-header">
                    <div class="chat-avatar">🎨</div>
                    <div class="chat-header-info">
                        <h3>Карикатурница Асистент</h3>
                        <p>Онлайн • Готов да помогна</p>
                    </div>
                </div>
                
                <div class="chat-messages" id="chatMessages">
                    <!-- Messages will be added here -->
                </div>
                
                <div class="chat-input-container">
                    <input type="text" class="chat-input" id="chatInput" placeholder="Напишете вашия въпрос...">
                    <button class="send-button" id="sendButton">
                        <i data-lucide="send"></i>
                    </button>
                </div>
            </div>
            
            <button class="chat-button" id="chatButton">
                <i data-lucide="message-circle"></i>
                <span class="notification-badge">1</span>
            </button>
        `;

        document.body.appendChild(widget);

        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    attachEventListeners() {
        const chatButton = document.getElementById('chatButton');
        const chatWindow = document.getElementById('chatWindow');
        const chatInput = document.getElementById('chatInput');
        const sendButton = document.getElementById('sendButton');

        chatButton.addEventListener('click', () => this.toggleChat());
        sendButton.addEventListener('click', () => this.sendMessage());
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById('chatWindow');
        const chatButton = document.getElementById('chatButton');
        const badge = chatButton.querySelector('.notification-badge');

        if (this.isOpen) {
            chatWindow.classList.add('open');
            chatButton.classList.add('active');
            chatButton.querySelector('i').setAttribute('data-lucide', 'x');
            if (badge) badge.style.display = 'none';
        } else {
            chatWindow.classList.remove('open');
            chatButton.classList.remove('active');
            chatButton.querySelector('i').setAttribute('data-lucide', 'message-circle');
        }

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    addWelcomeMessage() {
        setTimeout(() => {
            this.addBotMessage(
                'Здравейте! 👋 Аз съм вашият асистент. Как мога да ви помогна днес?',
                [
                    'Какви са цените?',
                    'Как работи процесът?',
                    'Готови фонове',
                    'Колко време отнема?'
                ]
            );
        }, 500);
    }

    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();

        if (!message) return;

        this.addUserMessage(message);
        input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Generate response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addBotMessage(response.text, response.quickReplies);
        }, 1000 + Math.random() * 1000);
    }

    addUserMessage(text) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i data-lucide="user"></i>
            </div>
            <div class="message-content">${this.escapeHtml(text)}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    addBotMessage(text, quickReplies = []) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';

        let quickRepliesHtml = '';
        if (quickReplies.length > 0) {
            quickRepliesHtml = '<div class="quick-replies">';
            quickReplies.forEach(reply => {
                quickRepliesHtml += `<button class="quick-reply-btn" onclick="chatbot.handleQuickReply('${reply}')">${reply}</button>`;
            });
            quickRepliesHtml += '</div>';
        }

        messageDiv.innerHTML = `
            <div class="message-avatar">🎨</div>
            <div class="message-content">${text}${quickRepliesHtml}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatMessages');
        const indicator = document.createElement('div');
        indicator.className = 'message bot';
        indicator.id = 'typingIndicator';
        indicator.innerHTML = `
            <div class="message-avatar">🎨</div>
            <div class="typing-indicator active">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        messagesContainer.appendChild(indicator);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Greetings
        if (this.containsAny(lowerMessage, this.knowledgeBase.greetings)) {
            return {
                text: 'Здравейте! 😊 Радвам се да ви помогна. Какво бихте искали да научите за нашите карикатури?',
                quickReplies: ['Цени', 'Как работи', 'Готови фонове']
            };
        }

        // Pricing
        if (this.containsAny(lowerMessage, this.knowledgeBase.pricing)) {
            return {
                text: 'Нашите цени започват от:<br><br>💎 Дигитален файл: от 40 лв.<br>🖼️ Рамкирана: от 65 лв.<br>⚡ Готови фонове: 40 EUR<br><br>Цената зависи от броя лица и допълнителни опции.',
                quickReplies: ['Поръчай сега', 'Какво включва?']
            };
        }

        // Process
        if (this.containsAny(lowerMessage, this.knowledgeBase.process)) {
            return {
                text: 'Процесът е лесен и бърз! 🎨<br><br>1️⃣ Качвате снимки<br>2️⃣ Описвате идеята си<br>3️⃣ Ние рисуваме<br>4️⃣ Получавате преглед<br>5️⃣ Одобрявате и получавате<br><br>Стандартно отнема 3-5 дни, но имаме и експресна опция!',
                quickReplies: ['Експресна поръчка', 'Започни поръчка']
            };
        }

        // Delivery
        if (this.containsAny(lowerMessage, this.knowledgeBase.delivery)) {
            return {
                text: '⏱️ Време за изработка:<br><br>• Стандартна: 3-5 дни<br>• Експресна: 24-48 часа (+20 лв.)<br><br>Дигиталните файлове се изпращат по имейл веднага след одобрение. Физическите продукти се изпращат с Еконт/Спиди.',
                quickReplies: ['Цени', 'Поръчай']
            };
        }

        // Changes
        if (this.containsAny(lowerMessage, this.knowledgeBase.changes)) {
            return {
                text: '✏️ Правим до 1 малка корекция безплатно (цвят, дреха, дребен детайл).<br><br>По-големи промени, изискващи редизайн, се таксуват допълнително според обема работа.',
                quickReplies: ['Разбрах', 'Още въпроси']
            };
        }

        // Photos
        if (this.containsAny(lowerMessage, this.knowledgeBase.photos)) {
            return {
                text: '📸 Ако снимките не са подходящи, ще се свържем с вас и ще поискаме други. Препоръчваме:<br><br>✓ Ясни, фокусирани снимки<br>✓ Добро осветление<br>✓ Фронтален ъгъл на лицето',
                quickReplies: ['Готов съм', 'Поръчай']
            };
        }

        // Templates
        if (this.containsAny(lowerMessage, this.knowledgeBase.templates)) {
            return {
                text: '🎨 Имаме готови фонове за различни поводи!<br><br>Моментно налични:<br>❤️ Свети Валентин<br><br>Скоро:<br>🎂 Рожден ден<br>💍 Сватба<br><br>Цена: 40 EUR (фиксирана)',
                quickReplies: ['Разгледай фонове', 'Персонализирана']
            };
        }

        // Default response
        return {
            text: 'Благодаря за въпроса! 😊 За по-детайлна информация, моля свържете се с нас на:<br><br>📧 hello@karikaturnica.shop<br>📱 +359 888 123 456<br><br>Или разгледайте нашите ЧЗВ по-долу на страницата.',
            quickReplies: ['Поръчай', 'ЧЗВ', 'Цени']
        };
    }

    handleQuickReply(reply) {
        const input = document.getElementById('chatInput');
        input.value = reply;
        this.sendMessage();
    }

    containsAny(text, keywords) {
        return keywords.some(keyword => text.includes(keyword));
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize chatbot when DOM is ready
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    chatbot = new ChatBot();
});
