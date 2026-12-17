let numeri = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25];

let decrescente = numeri.slice();
decrescente.sort(function (a, b) {
  return b - a;
});
console.log("Decrescente:", decrescente);

let crescente = numeri.slice();
crescente.sort(function (a, b) {
  return a - b;
});
console.log("Crescente:", crescente);
