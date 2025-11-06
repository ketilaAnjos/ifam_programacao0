/*Atividade 8*/
let numero = parseInt(prompt("Digite um número para ver sua tabuada:"))
const tabuada = []
for (let i = 0; i <= 10; i++) {
  tabuada[i] = numero * i
}
document.writeln(`<b>Tabuada de ${numero}:</b><br>`)
for (let i = 0; i <= 10; i++) {
  document.writeln(`${tabuada[i]}<br>`)
}