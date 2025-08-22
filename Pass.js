// password-generator.js
const generator = require('generate-password');

const password = generator.generate({
  length: 12,
  numbers: true,
  symbols: true,
  uppercase: true,
  excludeSimilarCharacters: true
});

console.log("Generated Password:", password);