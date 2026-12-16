const listaProjetos = document.getElementById("lista-projetos");
const campoBusca = document.getElementById("busca-projeto");
const botoesFiltro = document.querySelectorAll(".filtro-projeto");

let filtroAtual = "todos";

function carregarProjetos() {
    const projetos = JSON.parse(localStorage.getItem("projetos")) || [];

    const projetosFiltrados = projetos.filter(function (projeto) {
        const correspondeBusca = projeto.titulo
            .toLowerCase()
            .includes(campoBusca.value.toLowerCase());

        const status = projeto.status || "andamento";

        const correspondeFiltro =
            filtroAtual === "todos" ||
            (filtroAtual === "andamento" && status === "andamento") ||
            (filtroAtual === "concluidos" && status === "concluidos") ||
            (filtroAtual === "arquivados" && status === "arquivados");

        return correspondeBusca && correspondeFiltro;
    });

    listaProjetos.innerHTML = "";

    if (projetosFiltrados.length === 0) {
        listaProjetos.innerHTML = "<p>Nenhum projeto encontrado.</p>";
        return;
    }

    projetosFiltrados.forEach(function (projeto) {
        const cartao = document.createElement("article");
        cartao.classList.add("cartao-projeto");

        const dataAtualizacao = projeto.data
            ? new Date(projeto.data).toLocaleDateString("pt-BR")
            : "Data não informada";

        cartao.innerHTML = `
    <div class="icone-projeto">♫</div>

    <div class="informacoes-projeto">
        <h3>${projeto.titulo}</h3>
        <span class="status-projeto">${projeto.status || "Em andamento"}</span>
        <p>Atualizado em ${dataAtualizacao}</p>
    </div>

    <div class="acoes-projeto">
        <button class="reabrir-projeto" type="button">Reabrir</button>
        <button class="concluir-projeto" type="button">Concluir</button>
        <button class="arquivar-projeto" type="button">Arquivar</button>
    </div>
`;

        listaProjetos.appendChild(cartao);

        const botaoReabrir = cartao.querySelector(".reabrir-projeto");
        const botaoConcluir = cartao.querySelector(".concluir-projeto");
        const botaoArquivar = cartao.querySelector(".arquivar-projeto");

botaoReabrir.addEventListener("click", function () {
    atualizarStatus(projeto, "andamento");
});

       

botaoConcluir.addEventListener("click", function () {
    atualizarStatus(projeto, "concluidos");
});

botaoArquivar.addEventListener("click", function () {
    atualizarStatus(projeto, "arquivados");
});
    });
}

campoBusca.addEventListener("input", carregarProjetos);

botoesFiltro.forEach(function (botao) {
    botao.addEventListener("click", function () {
        botoesFiltro.forEach(function (item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");
        filtroAtual = botao.dataset.filtro;

        carregarProjetos();
    });
});

carregarProjetos();


function atualizarStatus(projetoSelecionado, novoStatus) {
    const projetos = JSON.parse(localStorage.getItem("projetos")) || [];

    const indice = projetos.findIndex(function (projeto) {
        return projeto.titulo === projetoSelecionado.titulo &&
               projeto.data === projetoSelecionado.data;
    });

    if (indice !== -1) {
        projetos[indice].status = novoStatus;

        localStorage.setItem("projetos", JSON.stringify(projetos));

        carregarProjetos();
    }
}

