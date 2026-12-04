import { describe, expect, it } from 'vitest';
import { calcularDesconto } from '../src/utils/prices.js';

describe('calcularDesconto', () => {
  it('aplica o percentual de desconto ao preço', () => {
    expect(calcularDesconto(100, 10)).toBe(90);
    expect(calcularDesconto(250, 20)).toBe(200);
  });

  it('retorna o preço original quando o desconto é 0%', () => {
    expect(calcularDesconto(99.9, 0)).toBe(99.9);
  });

  it('retorna 0 quando o desconto é 100%', () => {
    expect(calcularDesconto(80, 100)).toBe(0);
  });

  it('arredonda o resultado para duas casas decimais', () => {
    expect(calcularDesconto(10, 33)).toBe(6.7);
  });

  it('rejeita preços negativos', () => {
    expect(() => calcularDesconto(-1, 10)).toThrow(RangeError);
  });

  it('rejeita percentuais fora do intervalo de 0 a 100', () => {
    expect(() => calcularDesconto(100, -5)).toThrow(RangeError);
    expect(() => calcularDesconto(100, 101)).toThrow(RangeError);
  });
});
