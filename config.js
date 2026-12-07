// Configuração do app de finanças.
// Com firebase: null o app roda em "modo local" (dados só no aparelho), útil para testar.
window.APP_CONFIG = {
  nomeApp: "Finanças",
  firebase: {
    apiKey: "AIzaSyCJ6bYDuDuts_2dBbAK5edgwTAunEsIhlE",
    authDomain: "financas-horn.firebaseapp.com",
    projectId: "financas-horn",
    storageBucket: "financas-horn.firebasestorage.app",
    messagingSenderId: "408112867398",
    appId: "1:408112867398:web:6069b9c27510da55794247"
  },
  // Modelo do Gemini usado na aba Pergunte e na leitura de comprovantes
  modeloIA: "gemini-3.8-flash",
  // App Check (exigido pelo Firebase AI Logic): chave de SITE do reCAPTCHA / Fraud Defense (é pública). Deixe "" se não usar.
  appCheckSiteKey: "6LcCtj8uAAAAAJZu4JOUpc7h0OZXIWdwKegKJz5a",
  appCheckTipo: "enterprise"
};
