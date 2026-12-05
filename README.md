# Finanças · Horn

App web pessoal de finanças (pessoal + Horn Films), mobile-first, instalável no celular.

- **Hospedagem:** GitHub Pages deste repositório.
- **Dados:** Firebase (Firestore) do projeto criado para este app. Cada conta Google só enxerga os próprios dados (`firestore.rules`).
- **IA:** Firebase AI Logic (Gemini) para a aba *Pergunte* e para ler fotos de comprovantes.

## Como usar
1. Abra o link no celular, entre com o Google e use **Compartilhar → Adicionar à Tela de Início**.
2. Primeira vez: **engrenagem → Importar backup** com o arquivo `dados-iniciais.json` (fica só com você, nunca no repositório).
3. Todo mês: Nubank → Conta → Pedir extrato → **OFX** → no app, **+ → Importar extrato**. Lançamentos repetidos não duplicam.
4. Ao corrigir a categoria de um lançamento do extrato, marque **Lembrar** para o app aprender.

## Backup
Engrenagem → Exportar backup (.json). Guarde fora do GitHub.

## Importante
Nunca coloque extratos, backups ou dados pessoais neste repositório. O `firebaseConfig` do `config.js` não é segredo: quem protege os dados são as regras do Firestore.
