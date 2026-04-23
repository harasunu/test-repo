// Use global UMD export (ChatbotLib) provided by chatbot.umd.js
const Chatbot = window.ChatbotLib && (window.ChatbotLib.Chatbot || window.ChatbotLib.default);

// Configure the chatbot - replace with your real API URL and key
const bot = new Chatbot({
  apiUrl: 'https://api.example.com/chat',
  apiKey: '',
  context: [{ role: 'system', content: 'You are a helpful assistant.' }]
});

const messagesEl = document.getElementById('messages');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('send');

function append(role, text) {
  const div = document.createElement('div');
  div.className = 'msg ' + (role === 'user' ? 'user' : 'bot');
  div.textContent = (role === 'user' ? 'You: ' : 'Bot: ') + text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

sendBtn.addEventListener('click', async () => {
  const t = inputEl.value.trim();
  if (!t) return;
  append('user', t);
  inputEl.value = '';
  try {
    const res = await bot.send(t);
    const reply = res.reply || res.output || JSON.stringify(res);
    append('bot', reply);
  } catch (err) {
    append('bot', 'Error: ' + err.message);
  }
});
