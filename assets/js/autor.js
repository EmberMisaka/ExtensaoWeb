document.getElementById('formNovaNoticia')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const novaNoticia = {
        titulo: document.getElementById('titulo').value,
        tag: document.getElementById('tag').value,
        uf: document.getElementById('uf').value,
        conteudo: document.getElementById('conteudo').value,
        data: new Date().toLocaleDateString('pt-BR'),
        status: 'Publicado'
    };

    // Simulação de salvamento
    console.log("Salvando notícia...", novaNoticia);
    
    alert("Notícia publicada com sucesso! (Simulação)");
    window.location.href = 'index.html';
});