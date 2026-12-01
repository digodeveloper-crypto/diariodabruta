import { describe, expect, it } from 'vitest';
import cases from '../content/normalize_cases.json' with { type: 'json' };
import { normalize } from './normalize.ts';

describe('normalize: casos N da spec (seção 5.2)', () => {
  it('normalize_cases.json tem os 64 casos iniciais', () => {
    expect(cases.length).toBeGreaterThanOrEqual(64);
  });

  it.each(cases.map((c, index) => ({ id: `N${index + 1}`, ...c })))('$id: "$input" vira "$output"', ({ input, output }) => {
    expect(normalize(input)).toBe(output);
  });
});

describe('normalize: passo 1, caracteres', () => {
  it('aspas tipográficas e sinais de segundo e de minuto viram aspas simples', () => {
    expect(normalize('lift de 2\u201D')).toBe('lift 2pol');
    expect(normalize('lift de 2\u2033')).toBe('lift 2pol');
    expect(normalize('bomba d\u2019água')).toBe('bomba agua');
  });

  it('duas aspas simples seguidas viram aspas duplas', () => {
    expect(normalize("lift de 2''")).toBe('lift 2pol');
    expect(normalize('lift de 2\u2032\u2032')).toBe('lift 2pol');
  });

  it('sinal de vezes vira x', () => {
    expect(normalize('4 \u00D7 4')).toBe('4x4');
  });

  it('travessão e meia-risca viram hífen', () => {
    expect(normalize('75W\u201390')).toBe('75w-90');
    expect(normalize('para\u2014choque')).toBe('para choque');
  });

  it('formas de compatibilidade caem na forma comum (NFKC)', () => {
    expect(normalize('\uFF11\uFF12 \uFF36')).toBe('12v');
  });
});

describe('normalize: passo 2, números e unidades', () => {
  it('2.2: ponto de milhar some, casa decimal fica', () => {
    expect(normalize('1.234.567 km')).toBe('1234567km');
    expect(normalize('relação 3.73')).toBe('relacao 3.73');
  });

  it('2.4: aceita zr e aro com meia polegada', () => {
    expect(normalize('225/45 ZR17')).toBe('225/45r17');
    expect(normalize('215/75 R17,5')).toBe('215/75r17.5');
  });

  it('2.9: a letra a entre dois números não é ampere', () => {
    expect(normalize('15 a 20')).toBe('15 20');
    expect(normalize('30 amp')).toBe('30a');
  });

  it('2.10: cada unidade da lista cola no número, na forma canônica', () => {
    expect(normalize('60 AH')).toBe('60ah');
    expect(normalize('2 pol.')).toBe('2pol');
    expect(normalize('12 Volts')).toBe('12v');
    expect(normalize('55 watts')).toBe('55w');
    expect(normalize('10 mm')).toBe('10mm');
    expect(normalize('5 cm')).toBe('5cm');
    expect(normalize('80 quilos')).toBe('80kg');
    expect(normalize('9500 libras')).toBe('9500lb');
    expect(normalize('500 ml')).toBe('500ml');
    expect(normalize('4,5 lts')).toBe('4.5l');
    expect(normalize('2 bar')).toBe('2bar');
    expect(normalize('10000 kms')).toBe('10000km');
    expect(normalize('200 cv')).toBe('200cv');
    expect(normalize('200 HP')).toBe('200hp');
  });

  it('2.10: unidade colada a outra palavra não muda', () => {
    expect(normalize('12 volante')).toBe('12 volante');
    expect(normalize('SAE 40')).toBe('sae 40');
  });
});

describe('normalize: passos 3 a 6', () => {
  it('passo 3: ponto, barra e hífen só ficam nas três exceções', () => {
    expect(normalize('fim. começo')).toBe('fim comeco');
    expect(normalize('freio/embreagem')).toBe('freio embreagem');
    expect(normalize('ar-condicionado')).toBe('ar condicionado');
  });

  it('passo 4: irregulares e exceções', () => {
    expect(normalize('meses')).toBe('mes');
    expect(normalize('gases')).toBe('gas');
    expect(normalize('pães')).toBe('pao');
    expect(normalize('mãos')).toBe('mao');
    expect(normalize('ônibus')).toBe('onibus');
    expect(normalize('simples')).toBe('simples');
  });

  it('passo 4: regras de terminação, na ordem', () => {
    expect(normalize('conexões')).toBe('conexao');
    expect(normalize('painéis')).toBe('painel');
    expect(normalize('faróis')).toBe('farol');
    expect(normalize('motores')).toBe('motor');
    expect(normalize('cruzes')).toBe('cruz');
    expect(normalize('bons')).toBe('bom');
    expect(normalize('pass')).toBe('pass');
  });

  it('passo 4: só mexe em palavra só de letras com 4 letras ou mais', () => {
    expect(normalize('gps')).toBe('gps');
    expect(normalize('h4s')).toBe('h4s');
  });

  it('passo 5: se só sobram palavras vazias, elas ficam', () => {
    expect(normalize('de a')).toBe('de a');
    expect(normalize('para o freio')).toBe('para freio');
  });

  it('texto vazio ou só com pontuação devolve vazio', () => {
    expect(normalize('')).toBe('');
    expect(normalize(' -- ')).toBe('');
  });
});
