/*Atividade 2*/
let quantidade = parseInt(prompt("Quantos números deseja digitar?"))
const numeros = []
for (let i = 0; i < quantidade; i++) {
  numeros[i] = parseInt(prompt(`Digite o ${i + 1}º número:`))
}
document.writeln("<b>Vetor em ordem inversa:</b><br>")
for (let i = quantidade - 1; i >= 0; i--) {
  document.writeln(numeros[i] + "<br>")
}