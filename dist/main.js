"use strict";

var alunos = [{
  nome: 'Alice',
  nota: 7.5
}, {
  nome: 'Bruna',
  nota: 3.4
}, {
  nome: 'Camile',
  nota: 4.8
}, {
  nome: 'Diego',
  nota: 9.5
}, {
  nome: 'Eduardo',
  nota: 5.6
}, {
  nome: 'Fabio',
  nota: 6.0
}, {
  nome: 'Gabriela',
  nota: 4.3
}, {
  nome: 'Hugo',
  nota: 6.2
}, {
  nome: 'Inacia',
  nota: 7.8
}, {
  nome: 'Jane',
  nota: 9.0
}];
function filtraAlunosAprovados(item) {
  return item.nota >= 6.0;
}
var alunosAprovados = alunos.filter(filtraAlunosAprovados);
console.log(alunosAprovados);