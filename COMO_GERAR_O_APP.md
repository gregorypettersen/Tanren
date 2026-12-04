# Como gerar o app do Tanren no seu celular Android

Isto você faz uma vez só, no computador (Windows). Leva uns 40 minutos, quase tudo esperando download. Depois, para atualizar o app, bastam 2 cliques (parte 5).

O Android Studio é todo em inglês, então cada botão aparece aqui com a tradução entre parênteses.

---

## Parte 1 — Instalar os programas (uma vez só)

1. **Node.js** — https://nodejs.org
   Baixe o botão marcado **LTS** (versão estável). Instale clicando em **Next** (próximo) até o fim. Deixe todas as opções como vierem.

2. **Android Studio** — https://developer.android.com/studio
   Clique em **Download Android Studio** e aceite os termos. É grande (uns 3 GB).
   Na primeira vez que abrir, ele mostra um assistente: escolha **Standard** (padrão) e vá em **Next** (próximo) até ele terminar de baixar tudo. Demora mesmo.

3. **GitHub Desktop** — https://desktop.github.com
   Instale e entre com a sua conta `gregorypettersen`.

## Parte 2 — Baixar o projeto

1. No GitHub Desktop: **File → Clone repository** (arquivo → clonar repositório).
2. Escolha **gregorypettersen/tanren** e clique em **Clone** (clonar).
3. Ele vai salvar numa pasta, normalmente `Documentos\GitHub\tanren`. Guarde esse caminho.

## Parte 3 — Preparar o celular

1. No celular: **Configurações → Sobre o telefone** e toque **7 vezes** em **Número da versão** (ou "Versão do MIUI"/"Número de compilação", depende da marca). Aparece "Você agora é um desenvolvedor".
2. Volte e entre em **Configurações → Sistema → Opções do desenvolvedor** e ligue **Depuração USB**.
3. Ligue o celular no PC com o cabo. Se o celular perguntar "Permitir depuração USB?", toque em **Permitir**.

## Parte 4 — Gerar o app (primeira vez)

1. No GitHub Desktop, clique em **Repository → Open in Command Prompt** (repositório → abrir no prompt de comando). Abre uma janela preta já na pasta certa.
2. Copie e cole estes comandos, **um de cada vez**, apertando Enter depois de cada um e esperando terminar:

   ```
   npm install
   npx cap add android
   npm run app
   ```

   O primeiro baixa o Capacitor. O segundo cria a versão Android do jogo. O terceiro atualiza o jogo e abre o Android Studio sozinho.
3. No Android Studio, espere a barra de baixo terminar ("Gradle sync", a preparação do projeto). Na primeira vez pode levar uns minutos.
4. No alto da tela, ao lado de um triângulo verde ▶, deve aparecer o nome do seu celular. Clique no **▶ Run** (rodar).
5. O Tanren instala e abre no seu celular.

## Parte 5 — Atualizar o app quando eu publicar versão nova

1. No GitHub Desktop, clique em **Fetch origin** e depois **Pull origin** (buscar e baixar as novidades).
2. **Repository → Open in Command Prompt** e rode só:

   ```
   npm run app
   ```

3. No Android Studio, clique no **▶ Run** de novo.

---

## Se der erro

- **"npm não é reconhecido"**: o Node.js não terminou de instalar, ou a janela preta foi aberta antes. Feche, abra de novo pelo GitHub Desktop e tente outra vez.
- **O celular não aparece ao lado do ▶**: confira o cabo (alguns cabos só carregam), a Depuração USB ligada, e se você tocou em **Permitir** no celular.
- **Qualquer outra mensagem**: tire um print e me mande. Eu traduzo e digo o que fazer.

## O que fica para depois

- **Publicar na Play Store** exige uma conta de desenvolvedor do Google (pagamento único de US$ 25), um ícone, prints e a classificação etária. Fazemos juntos quando o jogo estiver pronto para testes com amigos.
- **O save** fica guardado no próprio celular. Save na nuvem vem junto com o multiplayer.
