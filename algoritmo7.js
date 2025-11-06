/*Atividade 7*/
let qtdNum = parseInt(prompt("Quantos números deseja somar?"))
let soma = 0
for (let i = 0; i < qtdNum; i++) {
  soma += parseInt(prompt(`Digite o ${i + 1}º número:`))
}
if (soma > 100) {
  document.writeln(`<b>Resultado da soma:</b> ${soma}`)
} else {
  document.writeln("A soma não ultrapassa 100.")
}