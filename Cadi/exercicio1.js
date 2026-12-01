let produto = {
    id:101,
    nome:"Teclado",
    preco: 150,
    estoque: 8,
    categoria: "Periféricos"
}
console.log("Valor Total: " + produto.preco * produto.estoque)

console.log (produto.nome + " - " + produto.preco + " - " + produto.estoque)

const produtoAtualizado = {...produto, estoque: 10}
if (produtoAtualizado.estoque  <9) {
    console.log("Produto Disponível")
}else{
    console.log("Produto Esgotado")
}    








