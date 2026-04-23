const resolve = require('@rollup/plugin-node-resolve').default;
const commonjs = require('@rollup/plugin-commonjs');

module.exports = {
  input: 'src/index.js',
  plugins: [resolve(), commonjs()],
  output: [
    {
      file: 'dist/chatbot.esm.js',
      format: 'esm'
    },
    {
      file: 'dist/chatbot.cjs.js',
      format: 'cjs'
    },
    {
      file: 'dist/chatbot.umd.js',
      format: 'umd',
      name: 'ChatbotLib'
    }
  ]
};
