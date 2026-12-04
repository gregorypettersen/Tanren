# Tanren (鍛錬)

Protótipo de idle RPG de forja para celular. Inspirado em Overgeared e Forge Master.

- `index.html`: o jogo inteiro (abra no navegador para jogar).
- `CHANGELOG_NOITE.md`: o que mudou em cada versão, com as decisões de design.
- `src_head.html` e `src_game.js`: as duas partes que formam o index.html (página e código do jogo).

Versão atual: 14.1 (joalheiro, pets em expedição, aliados resgatados, encomenda do Tetsu).

**Para gerar o app Android:** veja [COMO_GERAR_O_APP.md](COMO_GERAR_O_APP.md).

- `www/`: cópia do jogo que vira o app (gerada por `npm run build`).
- `package.json` e `capacitor.config.json`: configuração do Capacitor (app Android).

## Testes com bots
`tools/bot.js` joga sozinho (forja, equipa, aprimora, enfrenta chefes) e `tools/run_bot.py` roda o bot com Playwright:

    python3 tools/run_bot.py guerreiro '{"minutes":120,"spd":2}' 4

O último número é quantas voltas com renascimento. O resultado mostra os minutos de jogo em que cada chefe caiu.
