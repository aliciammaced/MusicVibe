const cronometro = document.getElementById("cronometro");

const botaoIniciar = document.querySelector(".sessao-iniciar");
const botaoPausar = document.querySelector(".sessao-pausar");
const botaoEncerrar = document.querySelector(".sessao-encerrar");

let segundos = 0;
let intervalo = null;

function atualizarCronometro() {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;

    cronometro.textContent =
        String(horas).padStart(2, "0") + ":" +
        String(minutos).padStart(2, "0") + ":" +
        String(segundosRestantes).padStart(2, "0");
}

botaoIniciar.addEventListener("click", function () {
    if (intervalo !== null) return;

    intervalo = setInterval(function () {
        segundos++;
        atualizarCronometro();
    }, 1000);
});

botaoPausar.addEventListener("click", function () {
    clearInterval(intervalo);
    intervalo = null;
});

botaoEncerrar.addEventListener("click", function () {
    clearInterval(intervalo);
    intervalo = null;
    segundos = 0;
    atualizarCronometro();
});

const botaoSalvar = document.querySelector(".sessao-salvar");
const mensagemSessao = document.getElementById("mensagem-sessao");

const campoPeca = document.getElementById("peca-musical");
const campoFragmento = document.getElementById("fragmento");
const campoObservacoes = document.getElementById("observacoes");

botaoSalvar.addEventListener("click", function () {
    const peca = campoPeca.value;
    const fragmento = campoFragmento.value;
    const observacoes = campoObservacoes.value;

    if (peca === "") {
        mensagemSessao.textContent = "Selecione uma peça musical antes de salvar.";
        return;
    }

    const sessao = {
    peca: peca,
    fragmento: fragmento,
    tempo: cronometro.textContent,
    observacoes: observacoes,
    data: new Date().toISOString()
};

    const historico = JSON.parse(localStorage.getItem("historicoSessoes")) || [];

historico.push(sessao);

localStorage.setItem("historicoSessoes", JSON.stringify(historico));
localStorage.setItem("ultimaSessao", JSON.stringify(sessao));

    mensagemSessao.textContent = "Sessão salva com sucesso! 💜";
});

const areaUltimaSessao = document.getElementById("ultima-sessao");

const ultimaSessao = JSON.parse(localStorage.getItem("ultimaSessao"));

if (ultimaSessao) {
    areaUltimaSessao.innerHTML = `
        <h3>Última sessão salva</h3>
        <p><strong>Peça musical:</strong> ${ultimaSessao.peca}</p>
        <p><strong>Fragmento:</strong> ${ultimaSessao.fragmento}</p>
        <p><strong>Tempo:</strong> ${ultimaSessao.tempo}</p>
        <p><strong>Observações:</strong> ${ultimaSessao.observacoes}</p>
    `;
}