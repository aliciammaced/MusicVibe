const usuarioSalvo = localStorage.getItem("usuarioMusicVibe");

if (usuarioSalvo) {
    const usuario = JSON.parse(usuarioSalvo);

    document.getElementById("perfil-nome").textContent = usuario.nome;
    document.getElementById("perfil-email").textContent = usuario.email;

    if (usuario.nascimento) {
        const partes = usuario.nascimento.split("-");
        const nascimentoFormatado = `${partes[2]}/${partes[1]}/${partes[0]}`;

        document.getElementById("perfil-nascimento").textContent =
            nascimentoFormatado;
    }
}