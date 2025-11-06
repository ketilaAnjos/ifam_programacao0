/*Atividade 3*/
let quantidade = parseInt(prompt("Quantos números?"))
let pares = 0
const numeros = []

for (let i = 0; i < quantidade; i++) {
  numeros[i] = parseInt(prompt(`Digite o ${i + 1} número:`))
  if (numeros[i] % 2 === 0) {
    pares++
  }
}

document.writeln(`<br><b>Números informados:</b><br>${numeros.join(", ")}<br>`)
document.writeln(`<br>Quantidade de pares: ${pares}`)