const btnpesquisarCEP = document.getElementById("btnpesquisar");
const btnlimparCEP = document.getElementById("btnlimpar");
const resultadoCEP = document.getElementById("resultado");

btnpesquisarCEP.addEventListener("click", event => {
    event.preventDefault(); //impede que o navegador recarregue a página oa clicar no botão.
    const inputCEP = document.getElementById("cepInput");
    const valorCEP = inputCEP.value.trim(); //le o texto e remove os espaços.

    if (valorCEP === ""){
        alert("Por favor, insira um CEP válido.");
    }

    const url = `https://viacep.com.br/ws/${valorCEP}/json/`;
    fetch(url)//dispara uma requisição ao servidor pedindo dados.
        .then(response => response.json())//converte a resosta em objeto JS 
        .then(data => {
            if(data.erro){
                alert("O CEP digitado está inválido!");
                console.error("O CEP digitado está inválido");
            }
            atribuirCampos(data)
        })
        
        .catch(erro => {
            console.error("Erro ao Buscar o CEP");
            alert("Erro ao buscar o CEP");
        })
});

function atribuirCampos(data){
    document.querySelector("#rua").value = data.logradouro;
    document.querySelector("#complemento").value = data.complemento;
    document.querySelector("#bairro").value = data.bairro;
    document.querySelector("#cidade").value = data.localidade;
    document.querySelector("#estado").value = data.estado;
    document.querySelector("#pais").value = data.regiao;
}
btnlimparCEP.addEventListener(`click`, (event) => {
    avent.preventDefault();
    document.querySelector("#cepInput").value = "";
    document.querySelector("#rua").value = "";
    document.querySelector("#complemento").value = "";
    document.querySelector("#bairro").value = "";
    document.querySelector("#cidade").value = "";
    document.querySelector("#estado").value = "";
    document.querySelector("#pais").value = "";
});