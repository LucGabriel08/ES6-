"use strict";

var alunos = [{
  nome: 'Lucas',
  nota: 9.7
}, {
  nome: 'Ana',
  nota: 5.8
}, {
  nome: 'Giullia',
  nota: 6.4
}, {
  nome: 'Miguel',
  nota: 4.1
}, {
  nome: 'Laura',
  nota: 7.9
}, {
  nome: 'Maria',
  nota: 1.6
}];
var alunosAprovados = alunos.filter(function (aprovados) {
  return aprovados.nota >= 6;
});
console.log(alunosAprovados);