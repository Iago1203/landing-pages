//pagina 7 - Validação, uso do find 
let produtos = [
    { id: 1, nome: "Notebook", preco: 2500, quantidade: 5 },
    { id: 2, nome: "Mouse", preco: 100, quantidade: 10 },
    { id: 3, nome: "Teclado", preco: 200, quantidade: 8 }
];

let produtoEncontrado = produtos.find(p => p.id === 2);
console.log(produtoEncontrado);

let resultado = produtos.find(p => p.id === 5);
if (resultado !== undefined) {
    console.log(resultado.nome);

} else {
    console.log("Produto não encontrado");
}