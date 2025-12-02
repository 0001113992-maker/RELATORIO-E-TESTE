document.addEventListener('DOMContentLoaded', function() {
    function mostrarUsuario() {
        let username = document.getElementById('username').value;
        let password = document.getElementById('password').value;

        if (username === "") {
            alert("Por favor, insira o nome de usuário.");
        } else if (password === "") {
            alert("Por favor, insira a senha.");
        } else if (username === "admin" && password === "admin1") {
            window.location.href = "home.html";
        } else {
            alert("Nome de usuário ou senha incorretos.");
        }
    }

    const botao = document.getElementById('meuBotao');
    botao.addEventListener('click', function(event) {
        event.preventDefault(); // IMPORTANTE: prevenir o submit do formulário
        mostrarUsuario();
    });
});
