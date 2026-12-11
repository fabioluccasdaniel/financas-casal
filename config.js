// Configuração do site — edite só este arquivo.
window.APP_CONFIG = {
  // Nomes que aparecem na tela e nas abas
  pessoas: {
    a: "Eu",
    b: "Heloisa"
  },

  // Cartões / formas de pagamento de cada um (aparecem na aba pessoal).
  // "Pix / dinheiro" é adicionado automaticamente para os dois.
  cartoes: {
    a: ["Nubank", "Mercado Pago"],
    b: ["Renner"]
  },

  // Cole aqui a configuração do seu projeto Firebase (veja o README).
  // Enquanto ficar null, o site funciona em "modo local": salva só no aparelho em uso.
  firebase: null
  // Exemplo:
  // firebase: {
  //   apiKey: "AIza...",
  //   authDomain: "seu-projeto.firebaseapp.com",
  //   projectId: "seu-projeto",
  //   storageBucket: "seu-projeto.appspot.com",
  //   messagingSenderId: "123456789",
  //   appId: "1:123456789:web:abc123"
  // }
};
