// Seletores para os elementos do formulário
const form = document.querySelector('#form-post');
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');

// Seletores para renderização
const renderizadorTitulo = document.querySelector('#renderizador-titulo');
const renderizadorConteudo = document.querySelector('#renderizador-conteudo');

// Adicionar evento de submit ao formulário
form.addEventListener('submit', function(e) {
    // Prevenir o comportamento padrão do formulário
    e.preventDefault();
    
    // Montar o objeto com os dados do post
    const data = {
        title: titulo.value,
        body: conteudo.value,
        userId: 1
    };
    
    // Configurações do fetch
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    // Fazer a requisição POST
    fetch(url, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
    .then(response => response.json())
    .then(postData => {
        // Renderização - onde ocorre a mágica
        renderizadorTitulo.innerHTML = postData.title;
        renderizadorConteudo.innerHTML = postData.body;
        
        // Limpar o formulário após o envio
        titulo.value = '';
        conteudo.value = '';
    })
    .catch(error => {
        console.error('Erro ao enviar o post:', error);
        alert('Erro ao enviar o post. Por favor, tente novamente.');
    });
});

