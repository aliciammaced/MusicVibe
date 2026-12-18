
const listaAtividades = document.getElementById("atividades-lista");

const atividadesSalvas = JSON.parse(
    localStorage.getItem("atividades")
) || [];

atividadesSalvas.forEach(function (atividade) {
    const item = document.createElement("div");
    item.classList.add("atividade-item");

    const horario = atividade.hora || "Sem horário";
    const duracao = atividade.duracao || "Não informada";
    const categoria = atividade.categoria || "Sem categoria";

    item.innerHTML = `
        <span class="atividade-ponto roxo"></span>
        <div class="atividade-icone">♫</div>
        <div class="atividade-info">
            <small>${horario}</small>
            <strong></strong>
            <p></p>
        </div>
    `;

    item.querySelector("strong").textContent = atividade.titulo;
    item.querySelector("p").textContent =
        `${categoria} • ${duracao}`;

    listaAtividades.appendChild(item);
});
