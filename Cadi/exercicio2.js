let cliente ={
    id: 1,
    nome:"Carlos Oliveira",
    endereco:{
        rua:"Rio das Flores",
        numero: 123,
        cidade: "Valença-RJ"
    },
    interesses:["Esportes", "Música", "Tecnologia"]
}
console.log(cliente.endereco.cidade)

console.log(cliente.interesses[0])

const clienteAtualizado = {...cliente, endereco:{cidade:"Belem-Pará"}}
console.log(clienteAtualizado)

clienteAtualizado.interesses.forEach(interese => {console.log(interese)})
