# Tanren — trabalho da noite (3→4 dez 2026)

Link: https://claude.ai/artifact/CitQpKNEj8MLm1ZCXBrao5 (o artefato está público; publicar exige shared_live "public" e artifact_title "Tanren — protótipo").
Arquivos: /tmp/head8.html + /tmp/game8.js → /home/claude/tanren/index.html. Bots: /tmp/bot4.js, /tmp/run4.py (uso: python3 /tmp/run4.py <classe> '<json opts>' [voltas]). Rodar sempre com timeout < 600 s em primeiro plano.
Última versão publicada: 1796343442-ead0 (v8).

## v8 — publicada 21:17
- Prólogo: o herói cai do céu no carvão do Tetsu; a escolha de classe vira "que tipo de lutador você era".
- Aliados entram por região: Kaito (monge, região 3, cura), Hana (caçadora, região 4, flechas), Goro (escudeiro, região 5, segura o golpe esmagador). Cada um tem 4 pedidos de amizade (aba Missões).
- Mercadora Mei (na Forja): troca material de regiões antigas 5 por 1 do material atual, ou compra por ouro.
- Chance de vitória contra o chefe calculada rodando a luta 40 vezes com o motor real.
- Forja pula sozinha para o material da região nova.
- Trava de segurança: se o jogo ficar pausado sem janela aberta, volta a rodar.

### Bots (180 min de jogo, sem renascer)
Chefe 5 (minutos de jogo), sem aliados → com aliados:
- Guerreiro 102 → 91 · Lutador 145 → 87 · Assassino 69 → 62 · Mago 63 → (1 corrida travou na região 2; 3 repetições não reproduziram)
Onde a dificuldade começa de verdade: chefe 3→4 e, principalmente, chefe 4→5. Os aliados foram posicionados exatamente aí (regiões 3, 4, 5).

### Decisões tomadas sozinho (aprovar ou desfazer)
- Aliados ficam com você ao renascer (são pessoas que você conheceu).
- Goro aparece na região 5 (Geleira), não no Deserto, porque o bot mostrou que a parede começa antes.

## v9 — publicada ~21:25 (versão 1796343753-8704)
Arquivos atuais: /tmp/head9.html + /tmp/game9.js (próximas mudanças partem daqui).
- Progresso offline de verdade: conta o tempo desde que o jogo foi fechado OU a aba/app foi para segundo plano. Limite 8 h (12 h com passe). O ritmo offline é calculado simulando lutas reais na fase atual (se o herói perde, rende menos e avisa).
- Rendimento offline = 50% do ritmo ativo (o primeiro teste a 75% + anúncio dobrando dava 30x o ouro da sessão ativa: generoso demais).
- Anúncios recompensados, todos opcionais (simulados com contagem de 3 s): dobrar o offline; forja grátis (5/dia); Bênção do Tetsu +25% dano e vida por 10 min (4/dia). Após perder para um chefe, o jogo sugere a Bênção.
- "Remover anúncios" agora funciona na loja simulada: as recompensas ficam instantâneas.
- Botão de teste "Simular 2 h fora" usa o sistema real.
- Corrigido no teste: o salvamento automático apagava o tempo fora antes de calcular.

### Decisões tomadas sozinho
- Nenhum anúncio forçado (só recompensados). Motivo: público de todas as idades + boa avaliação na loja; Legend of Slime e Forge Master também dependem quase só de recompensados.
- Offline a 50%: incentiva voltar ao jogo sem punir quem trabalha.

### Achado para a próxima etapa
- No celular, o botão flutuante "Forja" cobre os botões "Forjar" das receitas. Corrigir junto com a forja em etapas.

## v10 — publicada (versão 1796343852-c8ec)
Arquivos atuais: /tmp/head10.html + /tmp/game10.js.
- Forja reorganizada para celular: no topo, "Recomendado", a peça que mais aumenta o poder (calculado de verdade, equipando virtualmente), com o que falta. Depois o material, as categorias e só as receitas que o herói consegue usar ("Mostrar mais N de outras classes" revela o resto).
- Materiais/troca/Mei, Foco, Ajudas do dia e Chances viraram seções recolhíveis (lembram se estão abertas).
- O botão flutuante "Forja" some quando a oficina já está na tela (antes cobria os botões Forjar no celular).
- Corrigido no teste: a recomendação sugeria o Colar do Mestre (precisa de Sombra, que só existe na região 7). Agora ignora peças com especial impossível de obter.

### Decisão tomada sozinho
- Receitas de outras classes ficam escondidas por padrão. Motivo: 16 receitas numa tela de celular afogavam a escolha; os bots também desperdiçavam material em peças erradas.

## v11 — publicada (versão 1796344663-dd04)
Arquivos atuais: /tmp/head11.html + /tmp/game11.js.
- Cada um dos 10 chefes tem um golpe próprio a cada 4 turnos, com uma resposta certa (aparece na tela da batalha e no modo em turnos): Endurecer, Tremor (perde a vez), Erupção (queima), Cabeça Nova (cura 6%), Congelar (−30% de dano), Ferrão (veneno forte), Devorar (rouba buffs), Escudo de Pedra, Contra-golpe, Sopro do Dragão (ignora defesa).
- 30 inimigos com nome (3 por bioma) usando 5 corpos: slime, lobo, goblin e dois novos, morcego e esqueleto.
- Ícones de estado no modo em turnos (🔥 🧪 ❄️ 💫 🪨 🛡️ 🔁).
- Bots: a Hidra curando 10% travou o mago 2 h na região 4 → reduzida para 6%. Depois do ajuste, as 4 classes chegam à região 6 em 150 min de jogo (chefe 5 entre 55 e 86 min).

## Lista de arte — pronta
Documento: https://claude.ai/artifact/XZ5SyqjCEAggaeQJ8CaS6p
Tamanhos, paleta, nomes de arquivo, animações por personagem, 10 chefes, 30 camadas de cenário, 64 ícones, forja e efeitos, e a ordem de produção (os primeiros 10 minutos primeiro). Cerca de 470 quadros no total.

## Próximo (retomadas da madrugada)
- Regressão longa com renascimentos nas 4 classes (ver se os chefes novos não travaram o ciclo infinito).
- Polimento mobile (prints de todas as abas em 390 px).
- Ideia em avaliação: modo em turnos contra o chefe usar a mesma vida de chefe do automático? Hoje turnos = 3,5× vida e automático = 6×; turnos é mais fácil de propósito (recompensa a habilidade).

## v11.1 — publicada ~21:50 (versão 1796345325-014e)
Arquivos atuais: /tmp/head11.html + /tmp/game11.js (base para as retomadas).
- Celular: os contadores de materiais especiais saem do topo (continuam na Forja), e o topo cai de 3 para 2 linhas. Os aliados ficam em fila no rodapé da arena, sem cobrir o nome do herói. Nas listas de itens e pets, o botão desce para baixo do texto, que antes virava uma coluna estreita.
- Regressão com renascimentos (4 voltas × 80 min): assassino 6→8→9→11, guerreiro 4→5→8→11, mago 5→7→9→11, lutador 6→6→8→9. O ciclo infinito continua saudável com os chefes novos; o lutador ficou um pouco atrás.

## Pendências para as retomadas
1. Lutador um pouco mais lento nas voltas: investigar (talvez Rajada × Espinhos/Contra-golpe, que punem muitos golpes).
2. Torre: recompensas e traços por andar ainda são simples; os andares-guardião poderiam usar os golpes dos chefes.
3. Atualizar o documento de design com v8 a v11.
4. Resumo para o usuário às 9h40 (agendado).

## Pedido do usuário às 22:47 — design do multiplayer (feito)
Documento: https://claude.ai/artifact/MenKcuaD5MWXqFbNwqraSp
Arena assíncrona (Justa = números iguais, Aberta = poder real), guilda como ferraria coletiva (forja coletiva, chefe semanal, pedidos de material, herói emprestado, mentor), batalha de guildas semanal no mapa dos 10 biomas (3 dias de ação, ataques acumulam), ranks com nomes de metais e temporadas de 4 semanas, tabela do que o social influencia, ECA Digital (sem chat livre por padrão), ordem de construção (precisa de servidor: Godot + save na nuvem primeiro). 6 decisões em aberto para o usuário.
GitHub: add_repo falhou porque a conta GitHub do usuário não está ligada ao Claude. Tentar de novo nas retomadas (gregorypettersen/Tanren); se falhar, só avisar no resumo.

## GitHub ligado (23:10)
Repositório: https://github.com/gregorypettersen/tanren, clonado em /home/claude/tanren-repo (branch main).
Commits: v8, v9, v10, v11.1 (index.html + src_head.html + src_game.js + tools/bot.js + tools/run_bot.py + README + CHANGELOG).
Daqui em diante: a cada versão publicada, copiar /tmp/headN.html e /tmp/gameN.js para src_head.html/src_game.js, gerar index.html, copiar o CHANGELOG, commitar com mensagem "vN: …" e dar push em main (git -c push.negotiate=true push).

## NOVA PRIORIDADE (pedido do usuário às 23:11)
O usuário achou a versão no celular "muito ruim e não intuitiva" e quer ir para um app de verdade.
Prioridade das retomadas a partir de agora: REDESENHO MOBILE-FIRST da interface (vale para qualquer engine):
- arena fixa no topo (~40% da tela), barra de navegação fixa embaixo (Forja, Herói, Equipamento, Missões, Mais) no estilo Forge Master/Legend of Slime;
- um painel por vez, botões grandes (mín. 48 px), menos texto por tela, números grandes só onde importam;
- objetivo/missão como uma faixa curta acima da barra de baixo;
- testar em 390×844 e 360×800 com Playwright, prints de cada tela, e rodar os bots antes de publicar.
Decisão de engine pendente com o usuário (recomendação: manter web + Capacitor para gerar o APK, porque assim os bots e os testes automáticos continuam funcionando; Godot não roda neste ambiente para testes). Não migrar de engine sem resposta dele.

## Decisão do usuário (23:13): CAPACITOR
Nas retomadas, depois (ou junto) do redesenho mobile-first, preparar no repositório:
- package.json com @capacitor/core, @capacitor/cli, @capacitor/android (o npm está bloqueado neste ambiente: só escrever os arquivos, o usuário roda `npm install` no PC);
- capacitor.config.json (appId sugerido: com.tanren.forja, appName: Tanren, webDir: www);
- pasta www/ com o index.html do jogo;
- COMO_GERAR_O_APP.md em português, passo a passo: instalar Node.js LTS e Android Studio, baixar o repo (GitHub Desktop), `npm install`, `npx cap add android`, `npx cap sync`, `npx cap open android`, Run com o celular no cabo (ativar Depuração USB).

## v12 — publicada ~23:20 (versão 1796350706-bc92)
Arquivos atuais: /tmp/head12.html + /tmp/game12.js (no repo: src_head.html + src_game.js; `node tools/build.js` gera index.html e www/).
- Layout de app no celular: arena fixa no topo, barra de navegação fixa embaixo (Batalha, Forja, Equip., Herói, Missões, Mais), um painel por vez, bolinha vermelha quando há algo para coletar (missões, pontos livres, forja recomendada pronta).
- Nas telas da oficina, a arena encolhe e as habilidades somem (continuam na aba Batalha), para sobrar espaço.
- "Mais" reúne Pets, Ferreiro, Legado, Loja e Torre em botões grandes.
- O topo mostra só ouro, materiais da região e cristais; especiais, fragmentos e essências ficam nas telas onde importam.
- No computador continua o layout de 2 colunas.
- Bot de regressão (mago, 120 min): região 6, chefe 5 aos 59,5 min, sem mudança de equilíbrio.

## App Android (Capacitor 8) — preparado no GitHub
package.json, capacitor.config.json (appId com.tanren.forja), tools/build.js, www/ e COMO_GERAR_O_APP.md (passo a passo em português, com Node.js LTS, Android Studio, GitHub Desktop, depuração USB e `npm install` / `npx cap add android` / `npm run app`).
Não testado de ponta a ponta aqui: o npm está bloqueado neste ambiente. O usuário é o primeiro teste real; pedir print de qualquer erro.

## v13 — publicada ~00:02 (versão 1796353309-fcfb) — retomada 1
Arquivos atuais: /tmp/head13.html + /tmp/game13.js.
- Lutador: o soco básico passou de ×0,58 para ×0,66 e ele sofre metade dos Espinhos e do Contra-golpe.
  Diagnóstico: o lutador travava na região 9 (Templo, Regeneração) com o dobro do poder recomendado. Ele vira quase só vida e defesa, mata devagar, e o chefe se cura mais rápido do que apanha. A primeira hipótese (Espinhos e Contra-golpe) não mudou nada nos bots; só o dano extra resolveu.
  Bots (4 voltas × 80 min): lutador 5→8→9→11 e 6→6→8→9; guerreiro de referência 5→7→9→11.
- Torre: os andares-guardião (a cada 5) usam os golpes dos 10 chefes, em ordem. A dificuldade da torre cresce 1,5× mais rápido: antes um lutador com 60 min subia 30 andares seguidos; agora os jogadores chegam a andares um pouco acima da região em que estão (lutador 30 min, região 4: andar 26; guerreiro 90 min, região 6: andar 34).
- Documento "Análise crítica" atualizado com a situação dos 9 problemas (7 resolvidos, 2 parciais) e os links de tudo.

### Decisão tomada sozinho
- Passiva do lutador mudou (texto atualizado na aba Herói). Se preferir o lutador mais "tanque", é só desfazer o dano extra.

## Fila para as próximas retomadas
1. Passar pelos primeiros 15 minutos como um jogador novo, no celular (390 px), print a print: prólogo → escolher classe → primeira forja → equipar → primeiro chefe. Anotar e corrigir cada ponto confuso (é o que o usuário mais reclamou).
2. Conferir textos que ficaram longos demais para o celular (diálogos do Tetsu, cartões de missão).
3. Regressão final com renascimentos nas 4 classes antes do resumo das 9h40.

## v13.1 — publicada ~02:25 (versão 1796361851-46dd) — retomada 2
Passeio de jogador novo no celular (390 px), tela a tela, do prólogo até a primeira arma equipada. Problemas achados e corrigidos:
- ERRO: a primeira missão mostrava "⛏️ 9/5" (já sobrava material), mas a forja pedia o dobro (o contador usava a receita antiga, de antes do ajuste de custos). Isso deixava o jogador preso sem entender por quê.
- A primeira arma do guerreiro levava mais de 4 min a 1x (a Floresta solta Madeira e a espada pede Minério). Agora a primeira missão é "Derrote 5 inimigos" (22 s) e o Tetsu paga o material da primeira arma ("Grátis: o Tetsu paga a primeira arma" na forja).
- Antes da primeira forja não aparecem mais "Seu poder", "Inimigos aqui" nem "Chefe: 0% de vitória" em vermelho (assustava). Os botões de velocidade e de economia de bateria aparecem a partir da missão 4.
- A barra de habilidades só aparece quando há alguma habilidade (antes mostrava "· Arma · Arma · Peitoral · Amuleto" vazio).
- Botão do objetivo com rótulos curtos ("Coletar", "Forja"), porque "Coletar recompensa" saía cortado no celular.
- Na forja do celular o botão diz "🔨 Martelar" (antes "Martelar (espaço)", e celular não tem tecla de espaço).
Bots (120 min): guerreiro e assassino chegam à região 6 (chefe 5 aos 66 e 64 min), sem mudança de equilíbrio.

### Decisão tomada sozinho
- Primeira arma grátis (paga pelo Tetsu). Motivo: o momento mais importante do jogo (a primeira forja) estava a 4 min de distância para algumas classes.

## v13.2 — publicada ~03:10 (pedido do usuário)
- Toque em qualquer lugar da tela: avança diálogos, martela na forja (o jogador não precisa mirar no botão), fecha o resultado da forja (se o item for melhor, já equipa; se não, guarda), coleta a recompensa diária e o retorno offline (sem dobrar). Não vale na escolha de classe nem na luta em turnos (lá as escolhas importam). No computador, Enter/Espaço avança diálogos.

## PLANO PARA AS RETOMADAS (decisão do usuário às 03:10–03:15)
O usuário aprovou a direção; implementar nas retomadas, com bots antes de publicar:
1. Materiais de 10 para 4: Minério, Couro (absorve Tecido), Madeira, Gema. Remover Osso, Escama, Pena, Âmbar e Sombra (receitas e amuletos passam a usar os 4).
2. Joalheiro: encaixes por raridade (Comum 0, Incomum 0, Raro 1, Épico 2, Lendário/Mítico 3). Gemas por cor e bioma: Rubi (dano), Safira (vida), Esmeralda (crítico), Topázio (velocidade), Ônix (defesa). Fundir 3 iguais = 1 de nível acima. Gemas tiradas ao desencaixar não se perdem.
3. PETS FICAM (o usuário quer manter), mas com papel diferente dos aliados para não sobrepor:
   - Aliados = combate (cura, flechas, escudo), vindos da história.
   - Pets = fora do combate: EXPEDIÇÕES com timer real (1 h, 4 h, 8 h) que trazem materiais e gemas; cada pet tem uma especialidade (ex.: Toupeira = Minério, Corvo = gemas, Tanuki = ouro, Salamandra = melhora a raridade da próxima forja, Tartaruga = +1 h de limite offline). Pets também são colecionáveis com skins (venda direta). Tirar os bônus de combate dos pets.
   - A expedição de 8 h é o "motivo para voltar" que o usuário quer, sem parede de progressão.
4. Aliados escalonados por dia de jogo, além da região: Kaito a partir do 2º dia, Hana do 4º, Goro do 7º (o que vier por último: dia ou região). Cada um chega com cena curta e presente. 5º dia = recompensa marcante no calendário de entrada.
5. Encomenda do Tetsu: ao chegar na região 3, uma peça especial que fica pronta em 8 h reais.
Antes de publicar: bots nas 4 classes (sem renascimento e com renascimento), passeio de jogador novo no celular, registrar estatísticas usadas.
6. (03:19) Aliados RESGATADOS na história: cada aliado está preso por um chefe (Kaito pelo Titã de Obsidiana, região 3; Hana pela Hidra do Pântano, região 4; Goro pelo Colosso de Gelo, região 5). Ao vencer o chefe, o aliado é resgatado, mas precisa se recuperar na vila do Tetsu e só entra no grupo no dia seguinte (ou depois de 8 h, o que vier primeiro). Isso junta o resgate com o "motivo para voltar". Cena curta de resgate + cena de chegada com presente.
   DECIDIDO (03:23): o jogo continua LIVRE para todas as idades; o usuário vai chamar atenção pelo design (carisma, estilo), sem apelo sensual.
- **Publicado:** v14, versão 1796371921-8839 (05:12). GitHub: commit 0920046.
- **Para a retomada 4 (07:10):** ajustar o Assassino (encolher o bônus do conjunto de 6 peças ou o crítico); criar um ralo de material no fim do jogo; regressão final e mensagem das 09:40.

## v14.1 — retomada 4 (07:10–08:00) — equilíbrio entre as classes
- **Correção de uma leitura minha:** na v14 escrevi que "sobra material demais no fim". Estava errado. Aqueles números eram quantas vezes o bot ficou SEM material, não o estoque. Comparei com a v13: o bloqueio é parecido (cerca de 60 mil contra 66 mil). Os 3 materiais não deixaram o jogo nem mais fácil nem mais travado. Não é preciso criar um ralo de material.
- **Assassino:** crítico ×2,2 virou ×2,0; esquiva base 20% virou 15%; teto de esquiva 40% virou 35%. Sozinho isso NÃO resolveu: na 3ª volta ele ainda chegava à região 14–16.
- **Causa real: o renascimento cresce rápido demais.** A Essência cresce ×1,6 por região alcançada, então quem chega 2 regiões mais longe ganha 2,5 vezes mais e dispara. Mudei para ×1,5.
- **Bots depois do ajuste (3 voltas de 150 min):**

| Classe | Volta 1 | Volta 2 | Volta 3 |
|---|---|---|---|
| Guerreiro | região 8 | 9 | 11 |
| Mago | 6 | 9 | 11 |
| Lutador | 6 | 8 | 9 |
| Assassino | 6 | 9 | 11 |

  Todas vencem o chefe 5 entre 46 e 70 minutos na 1ª volta. Teste de tela (joalheiro, pets, encomenda) sem erros.
- **Ainda fraco:** o Lutador fica 1–2 regiões atrás no fim. Diferença aceitável para um protótipo, mas é o próximo a olhar.

# RESUMO DA NOITE (para as 10h)
**Versões publicadas:** 8 → 14.1. Link do jogo: https://claude.ai/artifact/CitQpKNEj8MLm1ZCXBrao5
**Código:** github.com/gregorypettersen/Tanren (pronto para Capacitor; guia em COMO_GERAR_O_APP.md).
**Decidi sozinho:**
- os nomes dos amuletos novos;
- os valores das gemas;
- expedição de 8 h rendendo ×10;
- os dias mínimos dos aliados (dia 2, 4 e 6);
- a nerf do Assassino e do renascimento;
- save novo (começa do zero).
**Docs:** Lista de arte · Multiplayer (design) · Análise crítica.
**Pendente / riscos:**
1. a espera de 8 h pelo aliado só se valida com gente real (metade dos jogadores de RPG some até o 4º dia);
2. o Lutador está um pouco atrás;
3. o mapa e o primeiro chefe ainda não têm arte;
4. não testei a v14 num celular de verdade, só numa tela de 390 px simulada.

## v15 — tarde de 04/12 — cena da forja (ideia do Gregory)
- A pinça leva o metal à fornalha, ele esquenta, vai para a bigorna, e um martelo flutuante bate a cada toque (3 marteladas).
- Cores fixas por qualidade: Fraco = cinza, Bom = verde, Perfeito = azul. A intensidade cresce a cada martelada (mais faíscas, maiores, tela tremendo mais). Três perfeitas = "PERFEIÇÃO TRIPLA", faíscas roxas e douradas.
- Bolinhas mostram as 3 marteladas com a cor de cada uma; sempre há texto, não só cor (daltonismo).
- Cena completa nas 5 primeiras forjas; depois, rápida (metal já em brasa). "Pular" continua igual.
- Arte provisória (emoji 🗜️ e 🔨, formas em CSS) — tamanhos fixos para o Gregory desenhar por cima: fornalha 92×96, bigorna 132×30, lingote 52×14, martelo ~46 px.
- **v15.1:** a pinça agora é desenhada (duas hastes fechando na ponta do metal) e se move junto com ele, como uma peça só; solta o metal na bigorna. "Forja rápida" usa a média das últimas 10 sessões de martelada (antes dava zero bônus). Depois de 5 forjas aparece "×5 rápido": forja até 5 de uma vez com a média e mostra o resumo e a melhor peça.
- **v15.2:** pinça redesenhada como tenaz de ferreiro (referência do Gregory): mandíbulas abraçando a ponta do metal, pino central, cabos longos com ponta preta.
- **v15.3:** ferramentas de teste à mostra (antes escondidas num menu fechado na aba Batalha): "Simular 2 h fora", "Avançar 8 h" e "Simular o próximo dia" ficam abaixo da luta e também na aba Mais do celular. "×5 rápido" libera depois de 3 forjas e aparece também no cartão Recomendado.

## v16 — arte 2D pintada e efeitos de batalha
- Personagens, aliados, 30 inimigos, 10 chefes, 5 pets e 10 fundos de bioma feitos no ComfyUI (Z-Image), recortados e convertidos para webp (pasta `assets/`, ~1,2 MB).
- Batalha: respiração (idle), avanço do inimigo ao atacar, tremida ao levar dano, morte com brilho, entrada do novo inimigo, números de dano/cura flutuando.
- Efeitos para cada poder (bola de fogo, raio, cortes, aura, cura, escudo, imagem fantasma) e para golpes básicos de cada classe; status visíveis (queimando, envenenado, escudo, atordoado).
- Tetsu com 5 poses de fala escolhidas pelo tom da frase; aliados com retrato.
- App: ícone e tela de abertura novos (forja com espada em brasa).
- Testes: navegador automático em celular e PC sem erros; robôs das 4 classes jogando 4 h simuladas com o mesmo equilíbrio da v15.

## v17 — arte 2D com contorno, personagens de lado e animações
- Toda a arte refeita em 2D com contorno de tinta (estilo RPG mobile coreano), menos "cara de IA".
- Heróis e aliados de lado olhando para o inimigo, com 3 poses (parado, atacando, tomando dano); inimigos e chefes olhando para o herói, com 2 poses (parado, atacando).
- Animações: respiração com leve balanço; ataque com preparo + avanço + troca para a pose de golpe; estilos por classe (guerreiro avança, assassino dá um bote com rastro, lutador dá dois socos, mago conjura); dano com recuo, inclinação e piscada branca/vermelha.
- Chefes refeitos para não parecerem humanos/personagens conhecidos; morcego de brasa refeito (parecia um dragão famoso).
- Tetsu com 5 expressões no estilo novo; pets novos.

## v18 — personagens "dentro" do cenário
- Cada região tem a sua luz: os personagens recebem a cor do ambiente, o reflexo do chão (lava laranja, gelo azul, areia quente…) e uma luz de contorno na cor do cenário.
- O contorno preto dos desenhos fica tingido pela cor do ambiente.
- Sombra de contato no chão, na cor da região (antes era uma sombra "flutuando").
- Uma camada de cor única por cima da cena inteira (fundo + personagens) e um leve desfoque no fundo.
- Removido o brilho branco na borda dos personagens, que dava o efeito de adesivo.
- Poses de ataque e de dano também são iluminadas. Sem luz no modo econômico.

## v19 — fundos novos no mesmo estilo dos personagens
- Os 10 cenários foram refeitos em 2D com contorno e cores chapadas, igual aos personagens (antes eram pinturas realistas).
- Cada cenário tem um chão plano onde os personagens pisam; ajuste de enquadramento no Templo e nas Ilhas do Céu.
- Luz do Pântano e do Abismo ajustada aos fundos novos; tirado o desfoque do fundo.

## v20 — personagens vivos no cenário
- Corpo animado por partes: os pés ficam presos no chão, o tronco respira e balança, e cabelo e roupa se mexem atrasados.
- Ao atacar o corpo inclina para a frente, ao tomar dano chacoalha e é empurrado para trás, ao conjurar se encolhe e solta.
- Ataques corpo a corpo atravessam a arena até o alvo e voltam, levantando poeira nos pés.
- Inimigos entram andando, aos passinhos.
- Cenário vivo por região (folhas e vaga-lumes, poeira, brasas, névoa, neve, areia, faíscas e relâmpagos que iluminam os personagens, pó, pétalas, nuvens), atrás e na frente dos personagens.
- O fundo se move devagar, como uma câmera.
- Corrigido: o tremor da tela apagava a sombra no chão.

## v21 — cenário em camadas (diorama 2.5D)
- Cada região ganhou 4 objetos soltos: 2 atrás dos personagens (árvores, pedras, cristais, colunas...) e 2 na frente (mato, pedras, neve...), mais escuros e desfocados.
- Câmera viva: deriva devagar e dá um empurrão para o lado de quem ataca; cada camada anda numa velocidade diferente (profundidade).
- Plantas e tecidos balançam com o vento; ilhas e pedras flutuantes sobem e descem; pedras e construções ficam firmes.
- Sombra projetada: cada personagem deita a própria silhueta no chão, na direção da luz da região.
- Barras de vida e nomes foram para os cantos de cima (esquerda: herói, direita: inimigo).
- Companheiros agora têm o mesmo tamanho do herói e ficam numa fileira logo atrás dele.

## v21.1
- Corrigido: objetos do fundo (como o tronco queimado do Vulcão) flutuavam no layout largo de computador; agora ficam apoiados na mesma linha de chão dos personagens.

## v22 — formação e companheiros em combate
- Formação por classe: na frente Guerreiro, Lutador e Goro; no meio Assassino e Hana; atrás Mago e Kaito. Vale também para o herói (o Mago fica atrás). Dois na mesma fileira ficam um mais acima e outro mais abaixo, para todos aparecerem.
- Hana atira uma flecha visível e mostra o dano dela no inimigo.
- Kaito lança uma luz verde de cura até o herói.
- Goro corre para a frente do herói e bloqueia o golpe esmagador; a cada 4 turnos dá um golpe de escudo (dano pequeno: 6% + 3% por nível do seu ataque).
- Barras de vida e nomes menores.

## v23 — grupo em losango
- Formação em losango alinhado: 1 na frente, 2 no meio (um em cima, outro embaixo), 1 atrás.
- Ordem: Goro (escudo) sempre na frente; depois Guerreiro/Lutador; Assassino e Hana; Mago; Kaito (cura) sempre atrás. O Mago fica no meio quando o Kaito está no grupo.
- Espaçamento calculado pelo tamanho dos personagens (fica certo no celular e no computador).
- Herói e companheiros menores (98 px no computador, 78 px no celular).

## v24 — interface artesanal + animação quadro a quadro
- Interface refeita sem "cara de IA": placas de ferro rebitadas, cabeçalho e barra em madeira, metas em pergaminho pregado, botões de metal (o principal em metal incandescente).
- Fontes Grenze (títulos) e Alegreya Sans (texto), embutidas no jogo (funcionam offline).
- 64 ícones desenhados no lugar dos emojis.
- Os 7 personagens (4 heróis + Kaito, Hana, Goro) têm animação de respiração quadro a quadro (Wan 2.2 no ComfyUI, 17 quadros).
- Lutador: soco em combo animado de verdade no ataque. Testes de ataque do Guerreiro, Lutador B e Lobo ficaram ruins e foram descartados.
- Kaito só cura quando falta vida; sem mais "+0" na tela.

## v24.1
- Sozinho, o herói volta para o canto esquerdo; a formação só se espalha com aliados (e o grupo todo recua quando há poucos).
- Materiais com nomes que fazem sentido: Minério de Cobre, Couro de Coiote, Madeira de Pinho Seco (antes era tudo "de Cobre").

## v25 — renascer com progresso + guia da barra
- Renascer mantém todos os itens. Inimigos ganham +25% de vida e ataque por renascimento; itens forjados depois ganham +20% nos atributos e uma estrela (★).
- Aviso de renascimento refeito: o que mantém, o que volta, o que muda (com os números).
- Balão explicando cada recurso da barra (aparece no início da missão "Forje a sua primeira arma"); tocar em qualquer recurso mostra o nome e para que serve.
- Ícones novos: minério com pepitas e picareta, couro em forma de pele, gemas coloridas, cristal roxo (antes parecia gelo), fragmento com desenho do colar.
- Cristal agora usa o mesmo ícone em todo lugar (antes o custo mostrava o ícone das gemas).
- Essência (estrela) saiu da barra: não servia para nada ainda.

## v26 — ícones de habilidade
- 14 ícones de habilidade desenhados (ComfyUI): o próprio herói fazendo o golpe (Grito de Guerra é o guerreiro gritando com a onda de som saindo da boca, Bola de Fogo é a maga lançando, etc.).
- Habilidade pronta brilha em laranja; em recarga fica apagada.
- Teste com bots do renascer novo (mesmo save antes de renascer, 4 h depois): guerreiro chegou à região 7 (regra antiga: 6); maga 6 e 6 (antiga: 6 e 5). Volta ao recorde em ~30 min.

## v27 — maga, faixas de nome, ícones escuros
- Maga: vida 95→105, defesa 4→5, ataca a cada 1,2 s (antes 1,4) com dano ×1,3; Manto Arcano 3/25 → 4/30 de defesa/vida; passiva nova "De longe": o inimigo perde o primeiro turno chegando perto.
  - Bots (4 h, 4 partidas): antes chegava à região 4–5 com nível 34–39 e matava em 24–69 s na região dela; agora região 4–5, nível 36–39, 6–35 s. Guerreiro sem mudança (região 4, nível 43–45).
- Nome no combate: faixa de pano na cor da classe com o nível num escudo de metal; inimigo com faixa espelhada (roxa = elite, preta e dourada = chefe).
- Ícones de habilidade: 7 refeitos com fundo preto (Grito, Rajada, Sombra, Lâmina, Meditação, Fantasma, Atordoar) e vinheta escura em todos.

## v28 — maga à frente
- Maga: vida 110, ataque base 16, ataca a cada 1,15 s com dano ×1,4; Escudo Arcano agora também tira venenos.
  - Bots (4 h, 4 partidas): região 4–6 (duas chegaram à 6), à frente do Guerreiro (região 4).
- Teste cruzado de builds (4 classes × 4 builds, mesmo equipamento): ver relatório na conversa.

## v29 — arma separada do herói
- Guerreiro sem espada (a espada foi apagada com inpainting no ComfyUI, pernas refeitas) + respiração refeita no Wan sem a arma.
- A espada agora é uma imagem separada: a ferramenta `tools/skins/skinsheet.py` segue o punho quadro a quadro (cv2), gira e encaixa a arma e redesenha os dedos por cima do cabo.
- Primeira skin de arma: Brasa Viva (Épica), liberada ao vencer o chefe do Vulcão. Escolha em Equipamento → Aparência da arma.
- Correção: o nome da habilidade que aparece no combate mostrava código de imagem.
- Cache das imagens renovado (v29): ícones novos aparecem sem precisar limpar o navegador.

## v30 — correções do teste dos jogadores
- Recompensa diária: cartões legíveis com ícone de cada dia, aviso "toque em qualquer lugar para coletar", tela "Recebido!" mostrando o que entrou, e a sequência pode ser revista na aba Missões.
- Botão "undefined" na missão da gema virou "Joalheiro" (e todo botão sem nome cai em "Ir"). Auditoria automática de todas as telas e missões não acha mais "undefined/NaN/null".
- Faixa escura embaixo do retrato do Tetsu removida.
- Tartaruga refeita: 4 patas e sem a mochila marrom.
- Pontos de atributo agora só manuais (+1 e +5); qualquer classe pode usar qualquer equipamento se tiver os atributos.
- Joalheiro: fundir ×1, ×5, máximo, e "Fundir tudo" em cadeia.
- Skin Brasa Viva agora aparece também nas poses de ataque e de dano.
- Velocidade 3×: botões de região, missão e habilidades não são mais recriados à toa (antes 3 de 12 trocas de mapa falhavam no teste; agora 12 de 12).
