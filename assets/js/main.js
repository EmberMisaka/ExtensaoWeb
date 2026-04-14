// Simulação de Banco de Dados (Array de Objetos)
const bancoNoticias = [
    {
        titulo: "Novas GPUs de 2026: Desempenho em hardware de diagnóstico",
        resumo: "Um olhar técnico sobre como as novas placas auxiliam na manutenção preventiva.",
        tag: "tecnologia",
        data: "14 Abr 2026",
        link: "publico/detalhe.html"
    },
    {
        titulo: "Manutenção de motores VHC: O guia definitivo",
        resumo: "Entenda a compressão e os aditivos ideais para o motor Flexpower.",
        tag: "carros",
        data: "12 Abr 2026",
        link: "publico/detalhe.html"
    },
    {
        titulo: "A ascensão das IAs no desenvolvimento Java moderno",
        resumo: "Como o ecossistema Spring está se adaptando às ferramentas de automação.",
        tag: "tecnologia",
        data: "10 Abr 2026",
        link: "publico/detalhe.html"
    },
    {
        titulo: "Dicas de investimento: FIIs e o mercado brasileiro",
        resumo: "Análise sobre MXRF11 e a estabilidade de dividendos para este trimestre.",
        tag: "finanças",
        data: "08 Abr 2026",
        link: "publico/detalhe.html"
    }
];

// Função principal de busca
function filtrarNoticias() {
    const input = document.getElementById('tagSearch');
    const filtro = input.value.toLowerCase();
    const grid = document.getElementById('newsGrid');

    // Filtra as notícias com base na tag
    const noticiasFiltradas = bancoNoticias.filter(noticia => 
        noticia.tag.toLowerCase().includes(filtro) || 
        noticia.titulo.toLowerCase().includes(filtro)
    );

    // Limpa o grid atual
    grid.innerHTML = "";

    // Se não encontrar nada
    if (noticiasFiltradas.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-dim);">Nenhuma notícia encontrada com este termo.</p>`;
        return;
    }

    // Renderiza as notícias filtradas
    noticiasFiltradas.forEach(noticia => {
        const card = `
            <article class="news-card">
                <div class="news-content">
                    <span class="tag">${noticia.tag}</span>
                    <h2>${noticia.titulo}</h2>
                    <p>${noticia.resumo}</p>
                    <div class="news-footer">
                        <span class="date">${noticia.data}</span>
                        <a href="${noticia.link}" class="read-more">Ler mais →</a>
                    </div>
                </div>
            </article>
        `;
        grid.innerHTML += card;
    });
}

// Inicializa a página carregando todas as notícias
window.onload = filtrarNoticias;