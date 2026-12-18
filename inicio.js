const usuarioSalvo = localStorage.getItem("usuarioMusicVibe");

if (usuarioSalvo) {
    const usuario = JSON.parse(usuarioSalvo);

    document.getElementById("nome-usuario").textContent = usuario.nome;
}