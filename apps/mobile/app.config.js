// CÓDIGO DE PROVA da B4 (PLT-02), não integrar.
//
// O app de prova (a tela única da B3b) monta com a configuração definitiva de app.json, mas
// com nome e identificador de teste: assim nunca toma o lugar do app de verdade num aparelho.
// O complemento expo-secure-store é da tela de prova, que guarda a chave do banco local.
module.exports = ({ config }) => ({
  ...config,
  name: 'Prova B4',
  slug: 'ddb-prova-b4',
  android: { ...config.android, package: 'test.diariodabruta.provab4' },
  plugins: [...(config.plugins ?? []), 'expo-secure-store'],
});
