//efeito do botão voltar ao Topo

function topo (){
    window.scrollTo(
        {
            top:0,
            left:0,
            behavior:"smooth"
        }
    )
}



//Validação de Login//

function login(){
    var logado = 0;
    var usuario = document.getElementById("usuario_login").value;
    var senha = document.getElementById("senha_login").value;

    if(usuario=="admin" && senha=="123456"){
        alert("Login realizado com sucesso!");
        logado = 1;
        window.location.href="index.html";
    }else{
        alert("Usuário ou senha incorretos. Tente novamente.");
    }
}

//Ativar alert no botão cadastrar

function cadastrar(){
    alert("Cadastro realizado com sucesso! Faça o login para continuar.");
    window.location.href="login.html";
}
