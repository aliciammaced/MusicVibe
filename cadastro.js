const formulario = document.getElementById("form-cadastro");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem!");
        return;
    }

    const generoSelecionado = document.querySelector(
        'input[name="genero"]:checked'
    );

    const usuario = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        nascimento: document.getElementById("nascimento").value,
        genero: generoSelecionado ? generoSelecionado.value : ""
    };

    localStorage.setItem("usuarioMusicVibe", JSON.stringify(usuario));

    alert("Cadastro realizado com sucesso!");

    window.location.href = "perfil.html";
});