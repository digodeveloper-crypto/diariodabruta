// Rota do catálogo de componentes (B5). Fica atrás da trava: sem EXPO_PUBLIC_CATALOGO=1 vai para o Carro.
// A conferência está escrita aqui, com a variável à vista, porque é assim que o Expo a troca pelo valor no build
// e o Metro tira do pacote o ramo que nunca roda. Sem a variável, o conteúdo do catálogo não entra no app de produção.
import { Redirect } from 'expo-router';

export default function RotaDoCatalogo() {
  if (process.env.EXPO_PUBLIC_CATALOGO === '1') {
    const { Catalogo } = require('../catalogo/Catalogo') as typeof import('../catalogo/Catalogo');
    return <Catalogo />;
  }
  return <Redirect href="/" />;
}
