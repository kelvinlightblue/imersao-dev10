document.addEventListener('DOMContentLoaded', () => {
    const inputBusca = document.getElementById('input-busca');
    const botaoBusca = document.getElementById('botao-busca');
    const cardContainer = document.querySelector('.card-container');

    let allData = [];

    // Função para renderizar os cards na tela
    const renderizarCards = (dados) => {
        cardContainer.innerHTML = ''; // Limpa os cards existentes
        if (dados.length === 0) {
            cardContainer.innerHTML = '<p>Nenhum resultado encontrado.</p>';
            return;
        }

        dados.forEach(item => {
            const card = document.createElement('article');
            card.className = 'card';

            card.innerHTML = `
                <h2>${item.nome}</h2>
                <p>Ano de criação: ${item.data_criacao}</p>
                <p>${item.descricao}</p>
                <a href="${item.link}" target="_blank">Saiba mais</a>
            `;
            cardContainer.appendChild(card);
        });
    };

    // Função para filtrar os dados
    const filtrarDados = () => {
        const termoBusca = inputBusca.value.toLowerCase();
        if (!termoBusca) {
            renderizarCards(allData); // Se a busca estiver vazia, mostra todos os cards
            return;
        }

        const dadosFiltrados = allData.filter(item => {
            const nome = item.nome.toLowerCase();
            const tags = item.tags.map(tag => tag.toLowerCase());
            // Busca no nome ou nas tags do item
            return nome.includes(termoBusca) || tags.some(tag => tag.includes(termoBusca));
        });

        renderizarCards(dadosFiltrados);
    };

    // Função para carregar os dados do data.json
    async function carregarDados() {
        try {
            const response = await fetch('data.json');
            allData = await response.json();
            //renderizarCards(allData); // Mostra todos os cards ao carregar a página
        } catch (error) {
            console.error("Erro ao carregar os dados do arquivo data.json:", error);
            cardContainer.innerHTML = '<p>Ocorreu um erro ao carregar as informações.</p>';
        }
    }

    // Adiciona os eventos
    botaoBusca.addEventListener('click', filtrarDados);
    inputBusca.addEventListener('keyup', (event) => { // Permite buscar pressionando a tecla Enter
        if (event.key === 'Enter') {
            filtrarDados();
        }
    });

    // Carrega os dados quando a página é carregada
    carregarDados();
});
