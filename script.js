const API_URL = 'http://localhost:3000/pets';

async function listar() {
    const res = await fetch(API_URL);
    const pets = await res.json();
    console.log(pets)

    const tabela = document.getElementById('tabelaPets');
    tabela.innerHTML = "";

    pets.forEach(pet => {
        tabela.innerHTML +=
        `
            <tr>
                <td>${pet.id}</td>
                <td>${pet.pet}</td>
                <td>${pet.tipo}</td>
                <td>${pet.nome}</td>
                <td>${pet.telefone}</td>
                 <td>
                    <button onclick="abrirEditar(${pet.id},'${pet.pet}','${pet.tipo}','${pet.nome}','${pet.telefone}')">Editar</button>
                    <button onclick="deletar(${pet.id})">Excluir</button>
                </td>



            </tr>
        
        ` 
        
    });
    
}
listar();
async function criar() {
    const pet = document.getElementById("petAdd").value;
    const tipo = document.getElementById("tipoAdd").value;
    const nome = document.getElementById("donoAdd").value;
    const telefone = document.getElementById("contatoAdd").value;

    await fetch(API_URL,{
        method: "POST" ,
        headers:{"Content-type": "application/json"},
        body:JSON.stringify({pet,tipo,nome,telefone})
    });
    fecharModal("modalAdicionar");
        listar();
}

function abrirModalAdicinar(){
    document.getElementById("modalAdicionar").style.display="flex";

}
function fecharModal(id){
    document.getElementById(id).style.display ="none" ;
    
}

function abrirEditar(id,pet,tipo,nome,telefone) {
    document.getElementById("idEdit").value = id;

    document.getElementById("petEdit").value = pet;

    document.getElementById("tipoEdit").value = tipo;

    document.getElementById("donoEdit").value = nome;

    document.getElementById("contatoEdit").value = telefone;

    document.getElementById("modalEditar").style.display = "flex";


}

async function atualizar() {

    const id = document.getElementById("idEdit").value ;
    const pet = document.getElementById("petEdit").value ;
    const tipo = document.getElementById("tipoEdit").value ;
    const nome = document.getElementById("donoEdit").value ;
    const telefone = document.getElementById("contatoEdit").value; 

    await fetch(`${API_URL}/${id}`,{
        method:"PUT",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({pet,tipo,nome,telefone})
    });
    fecharModal("modalEditar");
    listar();
    
}

listar();

async function deletar(id) {
    if (!confirm("Deseja excluir este pet?"))return;
    await fetch(`${API_URL}/${id}`,{
        method: "DELETE"
    });
    
    listar();}

