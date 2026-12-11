(function () {
  'use strict';

  const FALLBACK_MESSAGE =
    "Sorry, I'm having trouble connecting right now. In the meantime, you can browse conditions from the Gap Index, or reach us at verityproject.info@gmail.com.";
  const WELCOME_MESSAGE =
    "Hi! I can help you find a condition's representation score, explain how Verity works, or point you to the right place to reach out. What would you like to know?";

  let conversation = [];
  let isSending = false;

  const bubble = document.getElementById('verity-chatbot-bubble');
  const iconChat = document.getElementById('verity-chatbot-icon-chat');
  const iconClose = document.getElementById('verity-chatbot-icon-close');
  const chatWindow = document.getElementById('verity-chatbot-window');
  const messagesEl = document.getElementById('verity-chatbot-messages');
  const form = document.getElementById('verity-chatbot-form');
  const input = document.getElementById('verity-chatbot-input');
  const sendBtn = document.getElementById('verity-chatbot-send');
  const closeBtn = document.getElementById('verity-chatbot-close');

  if (!bubble || !chatWindow) return;

  let hasOpenedOnce = false;

  function toggleChat() {
    const willOpen = !chatWindow.classList.contains('is-open');
    chatWindow.classList.toggle('is-open', willOpen);
    bubble.setAttribute('aria-expanded', String(willOpen));
    if (iconChat) iconChat.style.display = willOpen ? 'none' : 'block';
    if (iconClose) iconClose.style.display = willOpen ? 'block' : 'none';

    if (willOpen) {
      if (input) input.focus();
      if (!hasOpenedOnce) {
        hasOpenedOnce = true;
        addMessage('assistant', WELCOME_MESSAGE);
      }
    }
  }

  function closeChat() {
    chatWindow.classList.remove('is-open');
    bubble.setAttribute('aria-expanded', 'false');
    if (iconChat) iconChat.style.display = 'block';
    if (iconClose) iconClose.style.display = 'none';
    bubble.focus();
  }

  chatWindow.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && chatWindow.classList.contains('is-open')) closeChat();
  });

  bubble.addEventListener('click', toggleChat);
  if (closeBtn) closeBtn.addEventListener('click', closeChat);

  function renderMessageHTML(text) {
    const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped.replace(/(https:\/\/verityproject\.xyz[^\s)]*)/g, (url) => {
      const hashIndex = url.indexOf('#');
      const href = hashIndex !== -1 && url[hashIndex + 1] === '/' ? url.slice(hashIndex + 1) : url;
      return `<a href="${href}">${url}</a>`;
    });
  }

  function addMessage(role, text) {
    const el = document.createElement('div');
    el.className = `verity-msg verity-msg--${role === 'user' ? 'user' : 'bot'}`;
    el.innerHTML = renderMessageHTML(text);
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTypingIndicator() {
    const el = document.createElement('div');
    el.className = 'verity-msg verity-msg--bot verity-msg--typing';
    el.id = 'verity-chatbot-typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function removeTypingIndicator() {
    const el = document.getElementById('verity-chatbot-typing');
    if (el) el.remove();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || isSending) return;

    addMessage('user', text);
    input.value = '';
    setSending(true);
    showTypingIndicator();

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: conversation }),
      });

      removeTypingIndicator();

      if (!response.ok) {
        addMessage('assistant', FALLBACK_MESSAGE);
        setSending(false);
        return;
      }

      const data = await response.json();
      const reply = data.reply || FALLBACK_MESSAGE;
      addMessage('assistant', reply);
      conversation.push({ role: 'user', content: text });
      conversation.push({ role: 'assistant', content: reply });
    } catch (err) {
      removeTypingIndicator();
      addMessage('assistant', FALLBACK_MESSAGE);
    } finally {
      setSending(false);
    }
  });

  function setSending(sending) {
    isSending = sending;
    input.disabled = sending;
    sendBtn.disabled = sending;
  }
})();
