/**
 * Calcula o preço final de um produto após aplicar um desconto percentual.
 *
 * @param preco Preço original do produto (maior ou igual a zero).
 * @param percentual Percentual de desconto, entre 0 e 100.
 * @returns Preço final, arredondado para duas casas decimais.
 */
export function calcularDesconto(preco: number, percentual: number): number {
  if (!Number.isFinite(preco) || preco < 0) {
    throw new RangeError('O preço deve ser um número maior ou igual a zero.');
  }
  if (!Number.isFinite(percentual) || percentual < 0 || percentual > 100) {
    throw new RangeError('O percentual deve estar entre 0 e 100.');
  }
  return Math.round(preco * (100 - percentual)) / 100;
}
