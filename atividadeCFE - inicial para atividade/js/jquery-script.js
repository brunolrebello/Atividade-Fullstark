//efeito de esconder formulário de cadastro
$(document).ready(function(){
    
    $("#botao-cadastrar").click(function(){
        $ ("#form-cadastro").slideToggle("Slow");
        $("#form-login").slideToggle("Slow");
        $("#botao-cadastrar").hide();
    });    
});    
