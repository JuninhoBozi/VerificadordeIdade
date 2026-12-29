# Exercício de JavaScript | Verificador de Idade

Este exercício foi desenvolvido como parte da lista de atividades propostas pelo professor **Gustavo Guanabara**, do canal [Curso em Vídeo](https://www.youtube.com/@CursoemVideo), com o objetivo de praticar e consolidar os conhecimentos em JavaScript.

## Sobre o projeto

O projeto consiste em um verificador de idade. O usuário informa seu ano de nascimento e seleciona seu gênero. Ao clicar no botão **"Verificar"**, A aplicação calcula a idade atual do usuário e apresenta uma imagem correspondente à sua faixa etária e ao gênero selecionado.

## Tecnologias utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- **HTML5:** estruturação dos elementos da página, formulários e campos de entrada.
- **CSS3:** estilização da interface e organização dos elementos.
- **JavaScript:** lógica de programação, cálculo da idade, estruturas condicionais e manipulação do DOM.

## Screenshots

### Tela inicial

![Tela inicial](screenshots/tela-inicial.png)

### Resultado da verificação

<p align="center">
  <img src="screenshots/resultado-jovem.png" width="45%">
  <img src="screenshots/resultado-idoso.png" width="48%">
</p>

## Conhecimentos praticados

Durante o desenvolvimento deste exercício, foi possível praticar e consolidar alguns conceitos importantes:

- **Manipulação de datas:** utilização do construtor `new Date()` para obter o ano atual e auxiliar no cálculo da idade.
- **Estruturas condicionais:** aplicação de `if`, `else if` e `else` para verificar as informações fornecidas pelo usuário.
- **Inputs do tipo radio:** utilização e verificação das opções selecionadas pelo usuário.
- **Manipulação do DOM:** interação entre JavaScript e HTML para obter informações dos campos e apresentar os resultados.
- **Criação dinâmica de elementos:** utilização de `document.createElement('img')` para criar elementos HTML diretamente pelo JavaScript.
- **Manipulação de atributos:** utilização de `.setAttribute('src', 'imagem.png')` para definir o caminho da imagem que será apresentada de acordo com a idade e o gênero selecionados.

## Desafios encontrados

Um dos principais desafios durante o desenvolvimento foi implementar a verificação do gênero selecionado.

Apesar de já conhecer o elemento `input` do tipo `radio`, ainda não sabia como identificar qual opção havia sido selecionada e utilizar essa informação como condição dentro de uma estrutura `if/else`. Foi necessário pesquisar e testar algumas possibilidades até compreender como realizar essa verificação.

Outro ponto interessante foi a manipulação das imagens.

Na primeira versão do projeto, foi criado um elemento `img` diretamente no HTML, que posteriormente era selecionado pelo JavaScript para alterar seu atributo `.src`, utilizando o caminho da imagem correspondente.

Já na versão final, optei por experimentar outra abordagem: utilizar `document.createElement('img')` para criar o elemento dinamicamente e `.setAttribute()` para definir sua imagem. Foi uma oportunidade interessante de conhecer outra maneira de trabalhar com elementos HTML através do JavaScript.

## Como executar

[Clique Aqui!](https://juninhobozi.github.io/ExercicioJavaScript/)

## Considerações finais

Este exercício foi uma oportunidade de colocar em prática conceitos que, até então, eu conhecia apenas de forma teórica, além de identificar algumas dificuldades e aprender a resolvê-las durante o desenvolvimento.

Mais do que simplesmente concluir a atividade, o objetivo foi compreender melhor como JavaScript pode interagir com HTML e modificar dinamicamente os elementos de uma página.