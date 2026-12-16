// TELA 14 - DETALHES DA ATIVIDADE

const atividades = JSON.parse(localStorage.getItem("atividades")) || [];

const atividade = atividades[atividades.length - 1];

if (atividade) {
    document.getElementById("titulo-detalhes").textContent = atividade.titulo;
    document.getElementById("descricao-detalhes").textContent = atividade.descricao || "Nenhuma descrição informada.";
    document.getElementById("duracao-detalhes").textContent = atividade.duracao || "Não informada";
    document.getElementById("data-detalhes").textContent = atividade.data || "Não informada";
    document.getElementById("hora-detalhes").textContent = atividade.hora || "Não informada";
    document.getElementById("categoria-detalhes").textContent = atividade.categoria || "Sem categoria";
    document.getElementById("categoria-info-detalhes").textContent = atividade.categoria || "Não informada";

    document.getElementById("status-detalhes").textContent =
        atividade.status === "concluida" ? "Concluída" : "Em andamento";
} else {
    document.getElementById("titulo-detalhes").textContent = "Nenhuma atividade cadastrada";
    document.getElementById("descricao-detalhes").textContent = "Cadastre uma atividade para visualizar seus detalhes.";
}

// BOTÃO EDITAR
document.getElementById("editar-atividade").addEventListener("click", function () {
    if (!atividade) {
        alert("Não há atividade para editar.");
        return;
    }

    const novoTitulo = prompt("Digite o novo título:", atividade.titulo);

    if (novoTitulo === null || novoTitulo.trim() === "") {
        return;
    }

    const novaDescricao = prompt("Digite a nova descrição:", atividade.descricao || "");

    if (novaDescricao === null) {
        return;
    }

    atividade.titulo = novoTitulo.trim();
    atividade.descricao = novaDescricao.trim();

    localStorage.setItem("atividades", JSON.stringify(atividades));

    document.getElementById("titulo-detalhes").textContent = atividade.titulo;
    document.getElementById("descricao-detalhes").textContent = atividade.descricao || "Nenhuma descrição informada.";

    alert("Atividade atualizada com sucesso!");
});

// BOTÃO CONCLUIR
document.getElementById("concluir-atividade").addEventListener("click", function () {
    if (!atividade) {
        alert("Não há atividade para concluir.");
        return;
    }

    atividade.status = "concluida";

    localStorage.setItem("atividades", JSON.stringify(atividades));

    document.getElementById("status-detalhes").textContent = "Concluída";

    alert("Atividade concluída com sucesso!");
});

// BOTÃO EXCLUIR
document.getElementById("excluir-atividade").addEventListener("click", function () {
    if (!atividade) {
        alert("Não há atividade para excluir.");
        return;
    }

    const confirmar = confirm("Tem certeza de que deseja excluir esta atividade?");

    if (confirmar) {
        atividades.pop();

        localStorage.setItem("atividades", JSON.stringify(atividades));

        alert("Atividade excluída com sucesso!");

        window.location.href = "nova-atividade.html";
    }
});