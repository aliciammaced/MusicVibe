
const botaoSalvar = document.querySelector(".botao-salvar-notificacoes");

const campos = {
    lembrete: document.querySelectorAll(".item-notificacao input")[0],
    meta: document.querySelectorAll(".item-notificacao input")[1],
    motivacao: document.querySelectorAll(".item-notificacao input")[2],
    gamificacao: document.querySelectorAll(".item-notificacao input")[3],
    professor: document.querySelectorAll(".item-notificacao input")[4],
    eventos: document.querySelectorAll(".item-notificacao input")[5],
    horario: document.getElementById("horario-lembrete"),
    naoPerturbe: document.getElementById("nao-perturbe"),
    inicioSilencio: document.getElementById("inicio-silencio"),
    fimSilencio: document.getElementById("fim-silencio")
};

function carregarPreferencias() {
    const preferencias = JSON.parse(
        localStorage.getItem("preferenciasNotificacoes")
    );

    if (!preferencias) return;

    Object.keys(campos).forEach(function (chave) {
        if (campos[chave].type === "checkbox") {
            campos[chave].checked = preferencias[chave];
        } else {
            campos[chave].value = preferencias[chave];
        }
    });
}

botaoSalvar.addEventListener("click", function () {
    const preferencias = {};

    Object.keys(campos).forEach(function (chave) {
        if (campos[chave].type === "checkbox") {
            preferencias[chave] = campos[chave].checked;
        } else {
            preferencias[chave] = campos[chave].value;
        }
    });

    localStorage.setItem(
        "preferenciasNotificacoes",
        JSON.stringify(preferencias)
    );

    alert("Preferências salvas com sucesso! 💜");
});

carregarPreferencias();
