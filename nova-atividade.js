const categoriaAtividade = document.getElementById("categoria-atividade");
const novaCategoria = document.getElementById("nova-categoria");
const botaoAdicionarCategoria = document.getElementById("adicionar-categoria");

botaoAdicionarCategoria.addEventListener("click", function () {
    const nomeCategoria = novaCategoria.value.trim();

    if (nomeCategoria === "") {
        alert("Digite o nome da categoria.");
        return;
    }

    const opcao = document.createElement("option");

    opcao.value = nomeCategoria;
    opcao.textContent = nomeCategoria;

    categoriaAtividade.appendChild(opcao);
    categoriaAtividade.value = nomeCategoria;

    novaCategoria.value = "";

    alert("Categoria adicionada com sucesso! 💜");
});


const formularioAtividade = document.getElementById("form-atividade");

formularioAtividade.addEventListener("submit", function (event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo-atividade").value.trim();
    const descricao = document.getElementById("descricao-atividade").value.trim();
    const duracao = document.getElementById("duracao-atividade").value;
    const data = document.getElementById("data-atividade").value;
    const hora = document.getElementById("hora-atividade").value;
    const categoria = categoriaAtividade.value;

    if (titulo === "") {
        alert("Por favor, informe o título da atividade.");
        return;
    }

    const atividade = {
        titulo: titulo,
        descricao: descricao,
        duracao: duracao,
        data: data,
        hora: hora,
        categoria: categoria
    };

    const atividades = JSON.parse(localStorage.getItem("atividades")) || [];
    atividades.push(atividade);

    localStorage.setItem("atividades", JSON.stringify(atividades));

    alert("Atividade criada com sucesso! 💜");

    formularioAtividade.reset();
});