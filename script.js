// BOTÃO BUSCAR CEP
document.getElementById("buscarCep").addEventListener("click", buscarCep);


// FUNÇÃO PARA BUSCAR O CEP
async function buscarCep() {

    let cep = document.getElementById("cep").value;

    // Validar o CEP
    if (!/^\d{8}$/.test(cep)) {
        alert("Digite um CEP válido com 8 números.");
        return;
    }

    // Consultar a API
    try {

        let resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");

        let dados = await resposta.json();

        // Verificar se o CEP existe
        if (dados.erro) {
            alert("CEP não encontrado.");
            return;
        }

        // Preencher os campos do endereço
        document.getElementById("rua").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("uf").value = dados.uf;

        console.log(dados);

    } catch (erro) {

        alert("Falha ao consultar o CEP.");

    }
}


// BOTÃO CADASTRAR CLIENTE
document.getElementById("formulario").addEventListener("submit", cadastrarCliente);


// FUNÇÃO PARA CADASTRAR CLIENTE
function cadastrarCliente(evento) {

    evento.preventDefault();

    // Pegar os dados do formulário
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let cep = document.getElementById("cep").value;
    let rua = document.getElementById("rua").value;
    let numero = document.getElementById("numero").value;
    let complemento = document.getElementById("complemento").value;
    let bairro = document.getElementById("bairro").value;
    let cidade = document.getElementById("cidade").value;
    let uf = document.getElementById("uf").value;


    // Validar campos obrigatórios
    if (nome === "" || email === "" || cep === "" || numero === "") {

        alert("Preencha todos os campos obrigatórios.");
        return;

    }

    // Validar o CEP
    if (!/^\d{8}$/.test(cep)) {

        alert("Digite um CEP válido.");
        return;

    }

    // Verificar se o endereço foi preenchido
    if (rua === "" || bairro === "" || cidade === "" || uf === "") {

        alert("Consulte um CEP válido antes de cadastrar.");
        return;

    }

    // Montar o endereço completo
    let endereco = rua + ", " + numero;

    if (complemento !== "") {
        endereco += ", " + complemento;
    }

    endereco += " - " + bairro + ", " + cidade + "/" + uf;


    // Inserir cliente na tabela
    let tabela = document.getElementById("listaClientes");

    let novaLinha = tabela.insertRow();

    novaLinha.insertCell(0).textContent = nome;
    novaLinha.insertCell(1).textContent = email;
    novaLinha.insertCell(2).textContent = telefone;
    novaLinha.insertCell(3).textContent = cep;
    novaLinha.insertCell(4).textContent = endereco;

}
