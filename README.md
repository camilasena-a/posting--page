# 📘 Posting Page

Uma página web simples que simula a criação de posts, similar ao Facebook e LinkedIn, utilizando JavaScript puro e comunicação com API REST.

## 📋 Descrição

Este projeto permite criar posts com título e conteúdo, enviando-os para uma API pública (JSONPlaceholder) e renderizando o resultado na página. É um projeto educativo que demonstra a interação entre HTML, CSS e JavaScript, além de trabalhar com requisições HTTP usando Fetch API.

## 🚀 Funcionalidades

- ✅ Formulário para criação de posts com título e conteúdo
- ✅ Envio de dados via POST para API externa
- ✅ Renderização dinâmica do resultado na página
- ✅ Interface limpa e responsiva
- ✅ Tratamento de erros

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica da página
- **CSS3** - Estilização e layout
- **JavaScript (ES6+)** - Lógica e interação com API
- **Fetch API** - Comunicação HTTP com API REST

## 📁 Estrutura do Projeto

```
posting--page/
│
├── index.html      # Estrutura HTML da página
├── style.css       # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Documentação do projeto
```

## 🎯 Como Usar

1. **Clone ou baixe o projeto**

2. **Abra o arquivo `index.html` no seu navegador**

   Você pode simplesmente fazer duplo clique no arquivo ou abrir através do navegador.

3. **Preencha o formulário**
   - Digite um título para o post
   - Escreva o conteúdo do post no campo de texto

4. **Clique em "Publicar Post"**

5. **Veja o resultado**
   - O post será enviado para a API
   - O título e conteúdo retornados serão exibidos na seção "Post Publicado"

## 📝 Estrutura do Código

### HTML (`index.html`)

- **Formulário** (`#form-post`): Contém os inputs para título e conteúdo
- **Área de renderização**: Elementos `#renderizador-titulo` e `#renderizador-conteudo` para exibir o resultado

### CSS (`style.css`)

- Reset básico com `box-sizing: border-box`
- Estilos responsivos e modernos
- Layout limpo e organizado

### JavaScript (`script.js`)

- **Seletores**: Captura dos elementos do DOM
- **Event Listener**: Intercepta o submit do formulário
- **Fetch POST**: Envia dados para a API JSONPlaceholder
- **Renderização**: Exibe o resultado retornado pela API

## 🔌 API Utilizada

O projeto utiliza a API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/):

- **Endpoint**: `https://jsonplaceholder.typicode.com/posts`
- **Método**: POST
- **Headers**: `Content-type: application/json; charset=UTF-8`

### Estrutura dos Dados

```javascript
{
    title: "Título do post",
    body: "Conteúdo do post",
    userId: 1
}
```

## 📚 Requisitos do Projeto

- ✅ Formulário com input de título e textarea para conteúdo
- ✅ Botão para submeter o formulário
- ✅ Seletores JavaScript para capturar valores
- ✅ Event listener no formulário com `preventDefault()`
- ✅ Objeto `data` com estrutura específica (`title`, `body`, `userId`)
- ✅ Fetch POST com headers corretos
- ✅ Renderização do resultado usando `innerHTML`
- ✅ HTML semântico
- ✅ IDs únicos nos elementos

## 🎨 Características Visuais

- Design limpo e moderno
- Cores inspiradas em redes sociais (azul #4267B2)
- Layout responsivo
- Feedback visual em interações

## ⚠️ Observações

- Este projeto utiliza uma API de teste (JSONPlaceholder), que não persiste dados reais
- Os dados enviados são simulados e retornam uma resposta de sucesso mesmo sem salvar
- Ideal para aprendizado e demonstração de conceitos de front-end

## 📖 Conceitos Demonstrados

- Manipulação do DOM
- Eventos JavaScript
- Requisições HTTP assíncronas
- Fetch API
- Promises e tratamento de erros
- HTML semântico
- CSS moderno

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido como parte de um desafio educacional focado em:
- Interação entre HTML e JavaScript
- Consumo de APIs REST
- Criação de interfaces dinâmicas

## 📄 Licença

Este projeto é de código aberto e está disponível para fins educacionais.

---

**Desenvolvido com ❤️ usando JavaScript puro**

