
const formulario = document.getElementById("form-login");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email-login").value;

    const usuarioSalvo = localStorage.getItem("usuarioMusicVibe");

    if (!usuarioSalvo) {
        alert("Nenhum cadastro encontrado. Cadastre-se primeiro!");
        return;
    }

    const usuario = JSON.parse(usuarioSalvo);

    if (email === usuario.email) {
        alert("Login realizado com sucesso!");
        window.location.href = "inicio.html";
    } else {
        alert("E-mail não encontrado. Verifique seus dados.");
    }
});
