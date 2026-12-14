
const listaSelecoes = document.getElementById("lista-selecoes");
const mensagemSelecoes = document.getElementById("mensagem-selecoes");
const botoesFiltro = document.querySelectorAll("[data-confederacao]");

let selecoes = [];
let confederacaoAtual = "Todas";

// Desabilita os filtros enquanto os dados são carregados
botoesFiltro.forEach(botao => {
    botao.disabled = true;
});

// Cria os cards das seleções
function renderizarSelecoes(lista) {
    listaSelecoes.replaceChildren();

    lista.forEach(selecao => {
        const card = document.createElement("article");

        // Bandeira da seleção
        const bandeira = document.createElement("img");

        bandeira.src = selecao.bandeira;
        bandeira.alt = `Bandeira: ${selecao.nome}`;
        bandeira.loading = "lazy";

        // Tratamento para imagens que não carregarem
        bandeira.onerror = () => {
            bandeira.alt = `Bandeira de ${selecao.nome} indisponível`;
            bandeira.removeAttribute("src");
        };

        // Nome da seleção
        const nome = document.createElement("h3");
        nome.textContent = selecao.nome;

        // Confederação
        const confederacao = document.createElement("p");
        confederacao.textContent =
            `Confederação: ${selecao.confederacao}`;

        // Situação da seleção
        const status = document.createElement("p");
        status.textContent = selecao.status;

        // Fonte da informação
        const fonte = document.createElement("a");
        fonte.href = selecao.fonte;
        fonte.textContent = `Fonte: ${selecao.nome}`;
        fonte.target = "_blank";
        fonte.rel = "noopener noreferrer";

        // Adiciona os elementos ao card
        card.appendChild(bandeira);
        card.appendChild(nome);
        card.appendChild(confederacao);
        card.appendChild(status);

        // Adiciona descrição quando disponível
        if (selecao.descricao) {
            const descricao = document.createElement("p");
            descricao.textContent = selecao.descricao;
            card.appendChild(descricao);
        }

        card.appendChild(fonte);

        listaSelecoes.appendChild(card);
    });

    // Atualiza a mensagem de quantidade
    if (lista.length === 0) {
        mensagemSelecoes.textContent =
            "Mostrando 0 seleções. Nenhuma seleção encontrada.";
    } else if (lista.length === 1) {
        mensagemSelecoes.textContent =
            "Mostrando 1 seleção.";
    } else {
        mensagemSelecoes.textContent =
            `Mostrando ${lista.length} seleções.`;
    }
}

// Filtra as seleções por confederação
function filtrarSelecoes(confederacao) {
    confederacaoAtual = confederacao;

    const listaFiltrada = confederacao === "Todas"
        ? selecoes
        : selecoes.filter(selecao =>
            selecao.confederacao === confederacao
        );

    renderizarSelecoes(listaFiltrada);

    // Atualiza o botão selecionado
    botoesFiltro.forEach(botao => {
        const ativo =
            botao.dataset.confederacao === confederacaoAtual;

        botao.setAttribute("aria-pressed", String(ativo));
    });
}

// Eventos dos botões de filtro
botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        filtrarSelecoes(botao.dataset.confederacao);
    });
});

// Carrega as seleções do arquivo JSON
async function carregarSelecoes() {
    try {
        const resposta = await fetch("dados/selecoes.json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar o arquivo JSON.");
        }

        selecoes = await resposta.json();

        // Verifica se os dados possuem o formato esperado
        if (!Array.isArray(selecoes)) {
            throw new Error("Formato inválido no arquivo JSON.");
        }

        // Verifica se cada seleção possui os dados necessários
        const dadosValidos = selecoes.every(selecao =>
            selecao &&
            typeof selecao.nome === "string" &&
            typeof selecao.confederacao === "string" &&
            typeof selecao.bandeira === "string" &&
            typeof selecao.status === "string" &&
            typeof selecao.fonte === "string"
        );

        if (!dadosValidos) {
            throw new Error("Existem dados inválidos no arquivo JSON.");
        }

        // Exibe todas as seleções
        filtrarSelecoes("Todas");

        // Libera os filtros após o carregamento
        botoesFiltro.forEach(botao => {
            botao.disabled = false;
        });

    } catch (erro) {
        mensagemSelecoes.textContent =
            "Não foi possível carregar as seleções. Tente novamente mais tarde.";

        console.error("Erro ao carregar seleções:", erro);
    }
}

// Inicia o carregamento
carregarSelecoes();
