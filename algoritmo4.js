/*Atividade 4*/
const vetor1 = [];
const vetor2 = [];
const resultado = [];

for (let i = 0; i < 10; i++) {
  vetor1[i] = parseInt(prompt(`Digite o ${i + 1} número do vetor 1:`));
}
for (let i = 0; i < 10; i++) {
  vetor2[i] = parseInt(prompt(`Digite o ${i + 1} número do vetor 2:`));
}

for (let i = 0; i < 10; i++) {
  resultado[i] = vetor1[i] * vetor2[i];
}
document.writeln("<b>Vetor resultante:</b><br>");
for (let i = 0; i < 10; i++) {
  document.writeln(resultado[i] + "<br>");
}