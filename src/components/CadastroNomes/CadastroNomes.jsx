import { useState } from "react";
import "../../global.css"

function CadastroNomes(){
    const[nomes, setNomes] = useState([])
    const[novoNome, setNovoNome] = useState("")

    function adicionarNomes(){
    if(novoNome.trim() === "") return
    setNomes([...nomes, novoNome])
    setNovoNome("")
  }


  return(
    <div>
        <h2>Lista de Nomes</h2>
        <input type="text"
        value={novoNome} onChange={(e) => setNovoNome (e.target.value)}
        placeholder="Digite um nome"  />
        <button onClick={adicionarNomes}>Adicionar</button>
        
    <ul>
          {nomes.map((nomes, index) =>(
            <li  key= {index}>{nomes}</li>))}
        </ul>
            </div>
    )
    }
    export default CadastroNomes

