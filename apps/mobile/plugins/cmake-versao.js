// Plugin de configuração do Expo: escolhe a versão do CMake do build do Android pela variável DDB_CMAKE_VERSION.
//
// Por quê: no Windows, o CMake 3.22.1 que o Android Studio instala traz o Ninja 1.10, que não aceita caminho de
// arquivo com mais de 260 caracteres. As bibliotecas nativas do app (react-native-screens, safe-area-context, svg)
// geram caminhos de 300 caracteres ou mais, e o build para com "Filename longer than 260 characters". O CMake 3.31.x do
// mesmo SDK traz o Ninja 1.12, que aceita. Sem a variável, nada muda (o padrão do Android continua valendo).
//
//   DDB_CMAKE_VERSION=3.31.6 pnpm build:android --abi x86_64
const { withAppBuildGradle } = require('expo/config-plugins');

module.exports = function comCmakeEscolhido(config) {
  return withAppBuildGradle(config, (c) => {
    const versao = process.env.DDB_CMAKE_VERSION;
    if (!versao) return c;
    if (!/^\d+\.\d+\.\d+$/.test(versao)) throw new Error(`DDB_CMAKE_VERSION inválida: ${versao}`);
    if (c.modResults.contents.includes('DDB_CMAKE_VERSION')) return c;
    // Logo depois de abrir o bloco `android {`: o plugin do React Native já cuida do resto do bloco externalNativeBuild.
    c.modResults.contents = c.modResults.contents.replace(
      /^android \{\n/m,
      `android {\n    // DDB_CMAKE_VERSION: ver plugins/cmake-versao.js\n    externalNativeBuild {\n        cmake {\n            version "${versao}"\n        }\n    }\n`,
    );
    return c;
  });
};
