# Finanças do casal

Site simples para registrar o que cada um recebe e o que estão pagando no mês. Ele mostra:

- a participação de cada um na renda;
- quanto cada um está pagando e quanto sobra;
- se a divisão está justa e quanto um deve passar para o outro quando não estiver;
- quais contas já foram pagas.

Com o Firebase configurado, os dois veem as mesmas informações em tempo real, cada um no seu celular. Sem o Firebase, o site funciona em modo local e salva só no aparelho em uso.

## Como usar

- Use **‹ ›** no topo para trocar de mês. Num mês novo, dá para copiar o mês anterior.
- Toque no nome de uma conta ou entrada para editar ou excluir.
- Marque a caixa quando a conta for paga.
- Na conta, **Dividido (proporcional)** reparte o valor pela renda de cada um.
- As abas com o nome de cada um guardam os **gastos fixos** e os **cartões** de cada um, e mostram quanto fica livre no fim do mês. Toque num cartão para ver e adicionar os lançamentos dele. Dá para cadastrar cartões novos com limite opcional. Os dois conseguem ver a aba do outro.
- Os nomes e os cartões de cada um ficam em `config.js`. Ao copiar um mês, os gastos fixos são copiados e os gastos pessoais começam zerados.

## 1. Publicar no GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Branch**, escolha `main` e a pasta `/ (root)`, e salve.
3. Depois de 1 ou 2 minutos, o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## 2. Ligar a sincronização (Firebase, gratuito)

1. Acesse https://console.firebase.google.com e crie um projeto. O Google Analytics não é necessário.
2. Vá em **Build → Authentication → Get started** e ative o provedor **Google**.
3. Em **Authentication → Settings → Authorized domains**, adicione `SEU-USUARIO.github.io`.
4. Vá em **Build → Firestore Database → Create database**. Escolha a região `southamerica-east1` (São Paulo) e o modo de produção.
5. Na aba **Rules** do Firestore, cole o conteúdo do arquivo `firestore.rules`, troque pelos dois e-mails de vocês e publique.
6. Em **Configurações do projeto (engrenagem) → Seus apps**, adicione um app **Web** (`</>`). Copie o objeto `firebaseConfig`.
7. Cole esse objeto em `config.js`, no lugar de `firebase: null`. Ali também dá para trocar os nomes que aparecem na tela.

A `apiKey` do Firebase pode ficar pública. Quem protege os dados são as regras do passo 5: só os dois e-mails liberados conseguem ler e escrever.

## Dica

No celular, abra o site e use **Adicionar à tela inicial**. Assim ele abre como um app.
