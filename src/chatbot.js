class Chatbot {
  constructor(options = {}) {
    const { apiUrl = '', apiKey = '', apiKeyHeader = 'Authorization', context = [] } = options;
    if (!apiUrl) throw new Error('apiUrl is required');
    this.apiUrl = apiUrl;
    this.apiKey = apiKey;
    this.apiKeyHeader = apiKeyHeader;
    this.context = Array.isArray(context) ? context.slice() : [];
  }

  async send(message, extra = {}) {
    if (!message) throw new Error('message is required');
    const payload = Object.assign({ message, context: this.context }, extra);
    const headers = { 'Content-Type': 'application/json' };
    if (this.apiKey) {
      headers[this.apiKeyHeader] = this.apiKeyHeader === 'Authorization' ? `Bearer ${this.apiKey}` : this.apiKey;
    }

    const res = await fetch(this.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`API error: ${res.status} ${res.statusText} - ${txt}`);
    }

    const data = await res.json();

    // try to extract a reply field, fallback to raw data
    const reply = data.reply || data.output || data.response || data.text || data.message || data;
    // update context with the conversation
    this.context.push({ role: 'user', content: message });
    this.context.push({ role: 'assistant', content: reply });

    return data;
  }
}

export default Chatbot;
