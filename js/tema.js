// selecao de elementos 
const botaoTema = document.querySelector("#alternarTema");
const corpoPagina = document.body;


// recuperação do tema salvo no localStorage, para manter a preferência mesmo após atualizarar a página

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "claro" || temaSalvo === "escuro") {
    corpoPagina.dataset.tema = temaSalvo;
}


// função para atualizar o texto do botão de alternância de tema

function atualizarBotaoTema() {

    const temaAtual = corpoPagina.dataset.tema;

    if (temaAtual === "escuro") {
        botaoTema.textContent = "Usar tema claro";
        botaoTema.setAttribute("aria-label", "Ativar tema claro");
    } else {
        botaoTema.textContent = "Usar tema escuro";
        botaoTema.setAttribute("aria-label", "Ativar tema escuro");
    }

}


// alternância de tema ao clicar no botão

botaoTema.addEventListener("click", function() {

    const temaAtual = corpoPagina.dataset.tema;
    const novoTema = temaAtual === "escuro" ? "claro" : "escuro";

    corpoPagina.dataset.tema = novoTema;
    localStorage.setItem("tema", novoTema);

    atualizarBotaoTema();

});


// chamada inicial para definir o texto correto do botão de alternância de tema

atualizarBotaoTema();
