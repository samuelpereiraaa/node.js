let litrosGastos = require("./functions")

test('gasolina 16 Km por litro', () => {
  expect(litrosGastos.calculoLitrosPorKm(32, "gasolina")).toBe(2);
});

test('etanol 11 Km por litro', () => {
  expect(litrosGastos.calculoLitrosPorKm(22, "etanol")).toBe(2);
});