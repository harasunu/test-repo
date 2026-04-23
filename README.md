# Chatbot JS Library

Simple configurable chatbot library for JavaScript and browser demos.

Quick start

1. Install dependencies and build:

```bash
npm install
npm run build
```

2. Serve the `demo/` folder and open it in a browser. For example:

```bash
npx serve demo
```

Usage

Import the default or named export:

```js
import Chatbot from 'chatbot-js-lib/src/index.js';
// or
import { Chatbot } from 'chatbot-js-lib';

const bot = new Chatbot({ apiUrl: 'https://api.example.com/chat', apiKey: 'SECRET', context: [] });
const res = await bot.send('Hello');
```

Browser demo

Build the library (step 1), then open `demo/index.html` in a small static server.
