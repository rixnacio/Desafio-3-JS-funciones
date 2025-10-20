// Desafío 1 Transformar una declaración de función a una función de expresión

// Versión original:
// function example(a, b, c) {
//   return a + b + c;
// }

// Versión transformada a función de expresión:
const example = function(a, b, c) {
  return a + b + c;
};

// Ejemplo de uso en consola:
console.log(example(2, 3, 4)); // Resultado: 9
