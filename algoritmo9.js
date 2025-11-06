/*Atividade 9*/

let qtdElementos = parseInt(prompt("Quantos números?"))
const vetorNum = []
let somaImpares = 0
for (let i = 0; i < qtdElementos; i++) {
  vetorNum[i] = parseInt(prompt(`Digite o ${i + 1}º número:`)) 
  if (i % 2 !== 0) somaImpares += vetorNum[i]
} 
document.writeln("<b>Vetor informado:</b><br>")
for (let i = 0; i < qtdElementos; i++) {
  document.writeln(vetorNum[i] + "<br>")
}
document.writeln(`<br>Soma das posições ímpares: ${somaImpares}`)