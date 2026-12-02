// Configuração do app (app.json) e a trava do catálogo: permissões, cópia de segurança, número de versão e a rota do catálogo.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { RAIZ } from './teste/design';

const pasta = join(RAIZ, 'apps', 'mobile');
const app = JSON.parse(readFileSync(join(pasta, 'app.json'), 'utf8')).expo as {
  version: string;
  scheme: string;
  userInterfaceStyle: string;
  plugins: string[];
  android: { package: string; versionCode: number; allowBackup: boolean; permissions: string[]; blockedPermissions: string[] };
};

describe('número de versão do Android (D-099)', () => {
  // versionCode = maior × 1.000.000 + menor × 1.000 + correção, tirado da versão do app (0.1.0 vira 1000).
  function versionCodeDe(versao: string): number {
    const [maior, menor, correcao] = versao.split('.').map(Number) as [number, number, number];
    return maior * 1_000_000 + menor * 1_000 + correcao;
  }

  it('a fórmula dá o que a decisão diz', () => {
    expect(versionCodeDe('0.1.0')).toBe(1000);
    expect(versionCodeDe('0.0.1')).toBe(1);
    expect(versionCodeDe('1.0.0')).toBe(1_000_000);
    expect(versionCodeDe('1.2.3')).toBe(1_002_003);
  });

  it('o versionCode escrito no app.json bate com a fórmula', () => {
    expect(app.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(app.android.versionCode).toBe(versionCodeDe(app.version));
    // O Android não aceita versionCode zero.
    expect(app.android.versionCode).toBeGreaterThanOrEqual(1);
  });
});

describe('permissões e cópia de segurança do Android (D-099)', () => {
  it('declara só a internet e bloqueia o que o projeto gerado pede sem o app usar', () => {
    expect(app.android.permissions).toEqual(['android.permission.INTERNET']);
    for (const bloqueada of [
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.SYSTEM_ALERT_WINDOW',
      'android.permission.VIBRATE',
    ]) {
      expect(app.android.blockedPermissions).toContain(bloqueada);
    }
  });

  it('a cópia de segurança automática do Android fica desligada', () => {
    expect(app.android.allowBackup).toBe(false);
  });

  it('o identificador é o da D-059 e o app segue o modo do sistema', () => {
    expect(app.android.package).toBe('br.com.diariodabruta.app');
    expect(app.userInterfaceStyle).toBe('automatic');
    expect(app.scheme).toBe('diariodabruta');
    expect(app.plugins).toContain('expo-router');
  });
});

describe('trava do catálogo', () => {
  const rota = readFileSync(join(pasta, 'src', 'app', 'catalogo.tsx'), 'utf8');

  it('a rota só carrega o catálogo dentro do desvio EXPO_PUBLIC_CATALOGO === "1"', () => {
    // A variável fica à vista na rota: é assim que o Expo a troca pelo valor e o Metro tira o ramo do pacote.
    const desvio = "if (process.env.EXPO_PUBLIC_CATALOGO === '1') {";
    expect(rota).toContain(desvio);
    const dentro = rota.slice(rota.indexOf(desvio), rota.indexOf('}\n  return <Redirect'));
    expect(dentro).toContain("require('../catalogo/Catalogo')");
    // Fora do desvio, só o redirecionamento para o Carro.
    expect(rota).toContain('return <Redirect href="/" />;');
    expect(rota.indexOf('require(')).toBeGreaterThan(rota.indexOf(desvio));
  });

  it('nenhum arquivo do app importa o catálogo de forma estática', () => {
    const importaOCatalogo = /^\s*(import|export)\b[^;]*from\s+['"][^'"]*\/catalogo\/[^'"]*['"]/m;
    const dentroDoCatalogo = join('src', 'catalogo');
    const achados = codigoDoApp().filter(({ caminho, texto }) => !caminho.includes(dentroDoCatalogo) && importaOCatalogo.test(texto));
    expect(achados.map((a) => a.caminho)).toEqual([]);
  });
});

function codigoDoApp(): Array<{ caminho: string; texto: string }> {
  const lista = (pastaAtual: string): string[] =>
    readdirSync(pastaAtual).flatMap((nome) => {
      const caminho = join(pastaAtual, nome);
      if (statSync(caminho).isDirectory()) return lista(caminho);
      return /\.(ts|tsx)$/.test(nome) && !/\.test\.tsx?$/.test(nome) ? [caminho] : [];
    });
  return lista(join(pasta, 'src')).map((caminho) => ({ caminho, texto: readFileSync(caminho, 'utf8') }));
}
