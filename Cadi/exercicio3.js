const produtos = [
    { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
    { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
    { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
    { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
    { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
    { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
    { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
    { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
    { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
    { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

console.log(produtos[0].nome)

console.log(produtos[2].preco)

    const produtosCadastrados = produtos.find(produto => produto.estoque === 0)
    if (produtosCadastrados !== undefined) {
        console.log("nome: " + produtosCadastrados.nome + " - estoque: " + produtosCadastrados.estoque)
    }



    
    console.log(produtos[0].id, produtos[0].nome, produtos[0].preco)

    let produtosFiltrados = produtos.filter(produto => produto.categoria === "Acessórios")
    console.log("---- Acessórios ----")

    console.log(produtosFiltrados)


    console.log("----Produtos com estoque menor que 100 ----")
    let produtosEstoque = produtos.filter(produto => produto.preco < 100)

    console.log(produtosEstoque)



    console.log("----Produtos com estoque maior que 0 ----")
    let produtosComEstoque = produtos.filter(produto => produto.estoque > 0)

    console.log(produtosComEstoque)


    console.log("----Produtos ativos e com estoque maior que 0 ----")
    let produtosAtivos = produtos.filter(produto => produto.ativo === true && produto.estoque > 0)

    console.log(produtosAtivos)   
    
        
    buscarProdutoPorId = (3) => {
        let produtoEncontrado = produtos.find(produto => produto.id === 3)
        console.log(produtoEncontrado)
    }
