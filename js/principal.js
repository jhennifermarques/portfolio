// para atualizar o ano no rodapé automaticamente
const elementoAno = document.querySelector("#anoAtual");
const anoAtual = new Date().getFullYear();

elementoAno.textContent = anoAtual;
