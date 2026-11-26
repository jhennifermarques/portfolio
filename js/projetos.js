// dados dos projetos

const projetos = [

    {
        nome: "Sistema de gerenciamento de imóveis",
        categoria: "web",
        imagem: "img/projetos/imoveis.png",
        tipoImagem: "Ilustração representativa",
        descricao:
            "Sistema web desenvolvido individualmente, desde a construção da interface até a integração com o banco de dados. Inclui autenticação e operações completas de cadastro, consulta, atualização e exclusão de registros.",
        tecnologias: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "CRUD"]
    },

    {
        nome: "Sistema de gerenciamento de loja esportiva",
        categoria: "software",
        imagem: "img/projetos/loja-esportes.png",
        tipoImagem: "Ilustração representativa",
        descricao:
            "Aplicação individual desenvolvida em Java, executada em terminal e estruturada com programação orientada a objetos. Abrange cadastro de categorias e produtos, controle de estoque, vendas, cálculos de valores e descontos e registro de trocas.",
        tecnologias: ["Java", "Programação orientada a objetos"]
    },

    {
        nome: "Sistema de gerenciamento de academia",
        categoria: "software",
        imagem: "img/projetos/academia.png",
        tipoImagem: "Ilustração representativa",
        descricao:
            "Aplicação individual desenvolvida em Java, executada em terminal, para cadastro e consulta de clientes, informações de planos e treinos, seleção de personal trainer e cálculo de IMC. O projeto utiliza classes, métodos, vetores e estruturas de controle.",
        tecnologias: ["Java", "POO", "Vetores", "Métodos"]
    },

    {
        nome: "Feirinha — aplicativo de lista de compras",
        categoria: "software",
        imagem: "img/projetos/feirinha.png",
        tipoImagem: "Captura da aplicação",
        descricao:
            "Aplicação de lista de compras desenvolvida com auxílio de inteligência artificial. O trabalho envolveu definição de requisitos, refinamento de prompts e análise crítica da interface e dos comportamentos da aplicação.",
        tecnologias: ["Python", "Streamlit", "Vibe Coding", "Engenharia de Prompt"]
    },

    {
        nome: "Banco de dados de cinema",
        categoria: "dados",
        imagem: "img/projetos/cinema.png",
        tipoImagem: "Diagrama do banco de dados",
        descricao:
            "Projeto individual de modelagem e implementação de banco de dados relacional para um sistema de cinema. Envolve criação de tabelas, relacionamentos e consultas SQL com junções, agrupamentos e funções de agregação.",
        tecnologias: ["MySQL", "SQL", "Modelagem de dados", "JOIN"]
    }

];


// seletores dos elementos

const listaProjetos = document.querySelector("#listaProjetos");
const botoesFiltro = document.querySelectorAll(".filtro-projeto");


// criação dos cartões de projeto

function criarCartaoProjeto(projeto) {

    const cartao = document.createElement("article");
    cartao.classList.add("cartao-projeto");


    // imagem e identificação do tipo de imagem
    const imagem = document.createElement("img");
    imagem.classList.add("imagem-projeto");
    imagem.src = projeto.imagem;
    imagem.alt = projeto.tipoImagem + " do projeto " + projeto.nome;
    imagem.loading = "lazy";

    cartao.appendChild(imagem);


    // categoria
    const categoria = document.createElement("p");
    categoria.classList.add("categoria-projeto");

    const nomesCategorias = {
        web: "Desenvolvimento web",
        software: "Desenvolvimento de sistemas",
        dados: "Banco de dados"
    };

    categoria.textContent = nomesCategorias[projeto.categoria];


    // título
    const titulo = document.createElement("h3");
    titulo.textContent = projeto.nome;


    // descrição
    const descricao = document.createElement("p");
    descricao.classList.add("descricao-projeto");
    descricao.textContent = projeto.descricao;


    // tecnologias
    const tecnologias = document.createElement("div");
    tecnologias.classList.add("tecnologias-projeto");

    projeto.tecnologias.forEach(function(tecnologia) {

        const etiqueta = document.createElement("span");
        etiqueta.classList.add("etiqueta-tecnologia");
        etiqueta.textContent = tecnologia;

        tecnologias.appendChild(etiqueta);

    });


    cartao.appendChild(categoria);
    cartao.appendChild(titulo);
    cartao.appendChild(descricao);
    cartao.appendChild(tecnologias);

    return cartao;

}


// exibição dos projetos e filtragem por categoria

function exibirProjetos(categoriaSelecionada = "todos") {

    listaProjetos.replaceChildren();

    const projetosFiltrados = projetos.filter(function(projeto) {

        return (
            categoriaSelecionada === "todos" ||
            projeto.categoria === categoriaSelecionada
        );

    });

    projetosFiltrados.forEach(function(projeto) {

        const cartaoProjeto = criarCartaoProjeto(projeto);
        listaProjetos.appendChild(cartaoProjeto);

    });

}


// eventos de clique nos botões de filtro

botoesFiltro.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const categoriaSelecionada = botao.dataset.categoria;

        botoesFiltro.forEach(function(outroBotao) {

            outroBotao.classList.remove("ativo");
            outroBotao.setAttribute("aria-pressed", "false");

        });

        botao.classList.add("ativo");
        botao.setAttribute("aria-pressed", "true");

        exibirProjetos(categoriaSelecionada);

    });

});


// exibição inicial de todos os projetos

exibirProjetos();
