/*Atividade 1*/
let quantidade = parseInt(prompt("Quantos números deseja digitar?"))
const numeros = []
for (let i = 0; i < quantidade; i++) {
  numeros[i] = parseInt(prompt(`Digite o ${i + 1} número:`))
}
document.writeln("<b>Números informados:</b><br>")
for (let i = 0; i < quantidade; i++) {
  document.writeln(numeros[i] + "<br>")
}