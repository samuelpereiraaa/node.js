const calculadora = require("./calculadora")

test('somando 1 + 1 resultado 2', () => {
  expect(calculadora.soma(1, 1)).toBe(2);
});

test('subtrair 1 - 1 resultado 0', () => {
  expect(calculadora.subtrair(1, 1)).toBe(0);
});

test('dividindo 10 / 2  resultado 5', () => {
  expect(calculadora.dividir(10, 2)).toBe(5);
});

test('multiplicar 1 * 1 resultado 1', () => {
  expect(calculadora.multiplicar(1, 1)).toBe(1);
});