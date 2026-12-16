
const listaSessoes = document.getElementById("lista-sessoes");
const botoesFiltro = document.querySelectorAll(".filtros-historico .filtro");

let filtroAtual = "todas";

function carregarHistorico() {
    const historico = JSON.parse(
        localStorage.getItem("historicoSessoes")
    ) || [];

    listaSessoes.innerHTML = "";

    const hoje = new Date();

    const sessoesFiltradas = historico.filter(function (sessao) {
        if (filtroAtual === "todas") return true;

        if (!sessao.data) return false;

        const dataSessao = new Date(sessao.data);

        if (filtroAtual === "semana") {
            const inicioSemana = new Date(hoje);
            inicioSemana.setHours(0, 0, 0, 0);
            inicioSemana.setDate(hoje.getDate() - hoje.getDay());

            return dataSessao >= inicioSemana;
        }

        if (filtroAtual === "mes") {
            return (
                dataSessao.getMonth() === hoje.getMonth() &&
                dataSessao.getFullYear() === hoje.getFullYear()
            );
        }

        return true;
    });

    if (sessoesFiltradas.length === 0) {
        listaSessoes.innerHTML = `
            <p class="historico-vazio">
                Nenhuma sessão encontrada neste período.
            </p>
        `;
        return;
    }

    sessoesFiltradas.slice().reverse().forEach(function (sessao) {
        const elemento = document.createElement("article");
        elemento.className = "sessao-historico";

        const dataFormatada = sessao.data
            ? new Date(sessao.data).toLocaleDateString("pt-BR")
            : "Data não registrada";

        elemento.innerHTML = `
            <div class="icone-musica">♫</div>

            <div class="informacoes-sessao">
                <h2>${sessao.peca || "Sessão de estudo"}</h2>
                <p>${sessao.fragmento || "Sem descrição"}</p>
            </div>

            <div class="data-sessao">
                <span>${dataFormatada}</span>
                <span>${sessao.tempo || "00:00"}</span>
            </div>

            <button class="botao-reproduzir" type="button">▶</button>
            <button class="botao-opcoes" type="button">⋮</button>
        `;

        listaSessoes.appendChild(elemento);
    });
}

botoesFiltro.forEach(function (botao, indice) {
    botao.addEventListener("click", function () {
        botoesFiltro.forEach(function (item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        areaDatas.style.display = "none";

        if (indice === 0) filtroAtual = "todas";
        if (indice === 1) filtroAtual = "semana";
        if (indice === 2) filtroAtual = "mes";

        carregarHistorico();
    });
});

carregarHistorico();

const botaoPersonalizado = document.getElementById("filtro-personalizado");
const areaDatas = document.getElementById("filtro-datas");
const dataInicial = document.getElementById("data-inicial");
const dataFinal = document.getElementById("data-final");
const botaoAplicar = document.getElementById("aplicar-periodo");

botaoPersonalizado.addEventListener("click", function () {
    botoesFiltro.forEach(function (botao) {
        botao.classList.remove("ativo");
    });

    botaoPersonalizado.classList.add("ativo");
    areaDatas.style.display = "flex";
});

botaoAplicar.addEventListener("click", function () {
    if (!dataInicial.value || !dataFinal.value) {
        alert("Selecione a data inicial e a data final.");
        return;
    }

    if (dataInicial.value > dataFinal.value) {
        alert("A data inicial não pode ser posterior à data final.");
        return;
    }

    filtroAtual = "personalizado";

    carregarHistoricoPersonalizado();
});

function carregarHistoricoPersonalizado() {
    const historico = JSON.parse(
        localStorage.getItem("historicoSessoes")
    ) || [];

    const inicio = new Date(dataInicial.value + "T00:00:00");
    const fim = new Date(dataFinal.value + "T23:59:59");

    const sessoesFiltradas = historico.filter(function (sessao) {
        if (!sessao.data) return false;

        const dataSessao = new Date(sessao.data);

        return dataSessao >= inicio && dataSessao <= fim;
    });

    listaSessoes.innerHTML = "";

    if (sessoesFiltradas.length === 0) {
        listaSessoes.innerHTML = `
            <p class="historico-vazio">
                Nenhuma sessão encontrada neste período.
            </p>
        `;
        return;
    }

    sessoesFiltradas.slice().reverse().forEach(function (sessao) {
        const elemento = document.createElement("article");
        elemento.className = "sessao-historico";

        elemento.innerHTML = `
            <div class="icone-musica">♫</div>

            <div class="informacoes-sessao">
                <h2>${sessao.peca || "Sessão de estudo"}</h2>
                <p>${sessao.fragmento || "Sem descrição"}</p>
            </div>

            <div class="data-sessao">
                <span>${new Date(sessao.data).toLocaleDateString("pt-BR")}</span>
                <span>${sessao.tempo || "00:00"}</span>
            </div>

            <button class="botao-reproduzir" type="button">▶</button>
            <button class="botao-opcoes" type="button">⋮</button>
        `;

        listaSessoes.appendChild(elemento);
    });
}