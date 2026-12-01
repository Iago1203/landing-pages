let frutas = ["Maçã", "Uva", "Morango"]
console.log(frutas [0])
console.log(frutas [1])
console.log(frutas [2])
console.log(frutas [3])


//push
frutas.push("Banana")
console.log(frutas)

//pop

frutas.pop()
console.log(frutas)

//length

let numeros = [10, 20, 30 , 40 , 50]
console.log(numeros.length)

let senha = "123.ago"
console.log(senha.length)
if(senha.length <9){
    console.log("Senha deve conter no mínimo 9 caracteres")
}

//filter

let nomes = [ "Ana", "Ana", "Maria", "João"]

let nomesFiltados = nomes.filter(nome => nome === "Ana")
console.log(nomesFiltados)

let num = [1, 2, 3, 4, 5] 
let dobroNumeros = num.map(numero => numero * 2)
console.log(dobroNumeros)

//for Each 

let cores =["Azul", "Verde", "Rosa"]

cores.forEach(cor =>{
    console.log("Cor: "+ cor)
})
















