/*Atividade5*/
let pessoas = parseInt(prompt("Quantas pessoas?"))
let somaIdade = 0
for (let i = 0; i < pessoas; i++) {
  somaIdade += parseInt(prompt(`Digite a idade da pessoa ${i + 1}:`))
}
let media = somaIdade / pessoas;
document.writeln(`<b>Média das idades:</b> ${media.toFixed(2)}`)