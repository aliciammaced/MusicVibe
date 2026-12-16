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
        observacoes: observacoes
    };

    localStorage.setItem("ultimaSessao", JSON.stringify(sessao));

    mensagemSessao.textContent = "Sessão salva com sucesso! 💜";
});