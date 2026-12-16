const descricaoProjeto = document.getElementById("descricao-projeto");
const contadorCaracteres = document.getElementById("contador-caracteres");

descricaoProjeto.addEventListener("input", function () {
    const quantidade = descricaoProjeto.value.length;

    contadorCaracteres.textContent = `${quantidade}/500 caracteres`;
});

const formularioProjeto = document.getElementById("form-projeto");
const tituloProjeto = document.getElementById("titulo-projeto");

formularioProjeto.addEventListener("submit", function (event) {
    event.preventDefault();

    const titulo = tituloProjeto.value.trim();
    const descricao = descricaoProjeto.value.trim();

    if (titulo === "") {
        alert("Por favor, informe o título do projeto.");
        return;
    }

    const projeto = {
        titulo: titulo,
        descricao: descricao,
        data: new Date().toISOString()
    };

    const projetos = JSON.parse(localStorage.getItem("projetos")) || [];

    projetos.push(projeto);

    localStorage.setItem("projetos", JSON.stringify(projetos));

    alert("Projeto criado com sucesso! 💜");

    formularioProjeto.reset();
    contadorCaracteres.textContent = "0/500 caracteres";
});

const botaoCancelar = document.getElementById("cancelar-projeto");

botaoCancelar.addEventListener("click", function () {
    formularioProjeto.reset();
    contadorCaracteres.textContent = "0/500 caracteres";
});