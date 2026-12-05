// Junta a página e o código do jogo em index.html e copia para www/ (a pasta que vira o app), junto com a arte (assets/).
const fs = require("fs"), path = require("path");
const html = fs.readFileSync("src_head.html", "utf8") + fs.readFileSync("src_game.js", "utf8");
fs.writeFileSync("index.html", html);
fs.mkdirSync("www/assets", { recursive: true });
fs.writeFileSync("www/index.html", html);
let n = 0;
if (fs.existsSync("assets")) for (const f of fs.readdirSync("assets")) { fs.copyFileSync(path.join("assets", f), path.join("www/assets", f)); n++; }
console.log("Pronto: index.html e www/ atualizados (" + n + " imagens).");
