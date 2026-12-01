//pagina 8 - Spread Operator(...) - produtoAtualizado

let produto = { id: 1, nome: "Armário", preco: 500 };

let produtoAtualizado = { ...produto, preco: 600 };
console.log(produto);

//Atualizado
console.log(produtoAtualizado);