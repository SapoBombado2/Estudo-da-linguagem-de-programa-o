let cardContainer = document.querySelector(".card-container");
let allLanguages = []; // Armazena todos os dados das linguagens

// Função para buscar todas as linguagens do data.json
async function fetchAllLanguages() {
    try {
        let resposta = await fetch("data.json");
        allLanguages = await resposta.json();
        // Renderiza todas as linguagens na carga inicial da página
        renderizarCards(allLanguages);
    } catch (error) {
        console.error("Erro ao carregar os dados das linguagens:", error);
        cardContainer.innerHTML = '<p>Erro ao carregar as linguagens. Por favor, tente novamente mais tarde.</p>';
    }
}

// Função para renderizar os cards com base nos dados fornecidos
function renderizarCards(dataToRender) {
    cardContainer.innerHTML = ''; // Limpa os cards existentes

    if (dataToRender.length === 0) {
        cardContainer.innerHTML = '<p>Nenhuma linguagem encontrada com o termo pesquisado.</p>';
        return;
    }

    for (let dado of dataToRender) {
        let card = document.createElement("article");
        card.classList.add("card");
        card.innerHTML = `
        <h2>Linguagem: ${dado.nome}</h2>
        <p><strong>Descrição:</strong> ${dado.descricao}</p>
        <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
        <a href="${dado.link}" target ="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(card);
    }
}

// Função para iniciar a busca (chamada pelo clique do botão)
function iniciarBusca() {
    let searchInput = document.querySelector('input[type="text"]');
    let searchTerm = searchInput.value.toLowerCase().trim(); // Obtém e limpa o termo de busca

    let filteredLanguages = allLanguages.filter(language => {
        const nomeMatch = language.nome.toLowerCase().includes(searchTerm);
        const descricaoMatch = language.descricao.toLowerCase().includes(searchTerm);
        // Verifica se alguma tag corresponde ao termo de busca
        const tagsMatch = language.tags.some(tag => tag.toLowerCase().includes(searchTerm));

        return nomeMatch || descricaoMatch || tagsMatch;
    });

    renderizarCards(filteredLanguages);
}

// Chama fetchAllLanguages para carregar e exibir todas as linguagens quando a página é carregada
document.addEventListener('DOMContentLoaded', fetchAllLanguages);

// Adiciona um event listener para o campo de input para permitir a busca ao pressionar 'Enter'
document.querySelector('input[type="text"]').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        iniciarBusca();
    }
});