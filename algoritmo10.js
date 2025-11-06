/*algoritmo10*/
let n = parseInt(prompt("Quantas disciplinas você tem?"));
let notas = [];
let soma = 0;

for (let i = 0; i < n; i++) {
  notas[i] = parseFloat(prompt("Digite a nota da disciplina " + (i + 1) + ":"));
  soma += notas[i];
}

let media = soma / n;

document.writeln("Notas informadas:<br>");
for (let i = 0; i < n; i++) {
  document.writeln("Disciplina " + (i + 1) + ": " + notas[i] + "<br>");
}

document.writeln("<br>Média geral: " + media + "<br>");

if (media >= 6) {
  document.writeln("<br>Situação: Aprovado de módulo!");
} else {
  document.writeln("<br>Situação: Reprovado de módulo.");
}