/*Atividade 6*/
let itens = parseInt(prompt("Quantos itens deseja registrar?"))
let total = 0
for (let i = 0; i < itens; i++) {
  let nome = prompt(`Nome do item ${i + 1}:`)
  let valor = parseFloat(prompt(`Valor do item ${nome}:`))
  document.writeln(`Item: ${nome} - Valor: R$ ${valor.toFixed(2)}<br>`)
  total += valor
}
document.writeln(`<br><b>Valor total da compra:</b> R$ ${total.toFixed(2)}`)