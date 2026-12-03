
const listaSelecoes = document.getElementById("lista-selecoes");
const mensagemSelecoes = document.getElementById("mensagem-selecoes");
const botoesFiltro = document.querySelectorAll("[data-confederacao]");

let selecoes = [];
let confederacaoAtual = "Todas";

botoesFiltro.forEach(botao => {
    botao.disabled = true;
});

function renderizarSelecoes(lista) {
    listaSelecoes.replaceChildren();

    lista.forEach(selecao => {
        const card = document.createElement("article");

        const bandeira = document.createElement("img");
        bandeira.src = selecao.bandeira;
        bandeira.alt = `Bandeira: ${selecao.nome}`;

        const nome = document.createElement("h3");
        nome.textContent = selecao.nome;

        const confederacao = document.createElement("p");
        confederacao.textContent =
            `Confederação: ${selecao.confederacao}`;

        const status = document.createElement("p");
        status.textContent = selecao.status;

        const fonte = document.createElement("a");
        fonte.href = selecao.fonte;
        fonte.textContent = `Fonte: ${selecao.nome}`;
        fonte.target = "_blank";
        fonte.rel = "noopener noreferrer";

        card.appendChild(bandeira);
        card.appendChild(nome);
        card.appendChild(confederacao);
        card.appendChild(status);

        if (selecao.descricao) {
            const descricao = document.createElement("p");
            descricao.textContent = selecao.descricao;
            card.appendChild(descricao);
        }

        card.appendChild(fonte);
        listaSelecoes.appendChild(card);
    });

    if (lista.length === 0) {
        mensagemSelecoes.textContent =
            "Mostrando 0 seleções. Nenhuma seleção encontrada.";
    } else if (lista.length === 1) {
        mensagemSelecoes.textContent = "Mostrando 1 seleção.";
    } else {
        mensagemSelecoes.textContent =
            `Mostrando ${lista.length} seleções.`;
    }
}

function filtrarSelecoes(confederacao) {
    confederacaoAtual = confederacao;

    const listaFiltrada = confederacao === "Todas"
        ? selecoes
        : selecoes.filter(selecao =>
            selecao.confederacao === confederacao
        );

    renderizarSelecoes(listaFiltrada);

    botoesFiltro.forEach(botao => {
        const ativo =
            botao.dataset.confederacao === confederacaoAtual;

        botao.setAttribute("aria-pressed", String(ativo));
    });
}

botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        filtrarSelecoes(botao.dataset.confederacao);
    });
});

async function carregarSelecoes() {
    try {
        const resposta = await fetch("dados/selecoes.json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar o arquivo JSON.");
        }

        selecoes = await resposta.json();

        filtrarSelecoes("Todas");

        botoesFiltro.forEach(botao => {
            botao.disabled = false;
        });

    } catch (erro) {
        mensagemSelecoes.textContent =
            "Não foi possível carregar as seleções. Tente novamente mais tarde.";

        console.error(erro);
    }
}

carregarSelecoes();
