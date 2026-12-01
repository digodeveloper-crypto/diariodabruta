# Prova B3e: notificação local com o app fechado

Código de prova, descartável, só no ramo `feature/LEM-08-prova-notificacao`. O resultado e a proposta estão em `doc/decisoes.md` (D-080 a D-084).

## Gerar o app de prova (Android)

Em `apps/mobile`, com `ANDROID_HOME` e `JAVA_HOME` configurados:

```
pnpm install --filter @diariodabruta/mobile
npx expo prebuild --platform android --no-install
cd android && ./gradlew :app:assembleRelease     # no Windows: gradlew.bat
```

O arquivo sai em `android/app/build/outputs/apk/release/app-release.apk`. Para um emulador x86_64, ponha `reactNativeArchitectures=x86_64` em `android/gradle.properties` antes de compilar (compila só essa arquitetura). A pasta `android/` é gerada e não entra no git. O app é o "B" de D-080: não declara a permissão de alarme exato. Para a versão "A", ponha `"permissions": ["SCHEDULE_EXACT_ALARM"]` em `app.json`, dentro de `expo.android`.

## Medir no emulador

Criar um emulador `ddb-b3e` de uma imagem já instalada, ligar, instalar o app e rodar, em `apps/mobile`:

```
node prova/medir-notificacao.mjs --lista
node prova/medir-notificacao.mjs --aparelho emulator-5572 --sem-alarme-declarado recentes soneca ...
```

Use `--sem-alarme-declarado` com o app B. Cada rodada vai para `.medicoes/resultados.jsonl`. O roteiro só roda em emulador cujo nome comece com `ddb-`.

## Repetir em aparelho de verdade

O roteiro de poucos passos, sem adb, está em D-082 de `doc/decisoes.md`. O app tem quatro botões de agendamento (1 min, 10 min, 60 min, 8 horas) e mostra a hora marcada.
