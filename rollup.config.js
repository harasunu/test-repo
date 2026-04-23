import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';

export default {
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
