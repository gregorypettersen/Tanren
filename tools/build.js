// Junta a página e o código do jogo em index.html e copia para www/ (a pasta que vira o app).
const fs = require("fs");
const html = fs.readFileSync("src_head.html", "utf8") + fs.readFileSync("src_game.js", "utf8");
fs.writeFileSync("index.html", html);
fs.mkdirSync("www", { recursive: true });
fs.writeFileSync("www/index.html", html);
console.log("Pronto: index.html e www/index.html atualizados.");
