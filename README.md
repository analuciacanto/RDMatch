# Apresenatação

Com o RDMatch, você define suas preferências e as funcionalidades que procura, e nosso recomendador utiliza essas informações para indicar os produtos mais adequados ao seu perfil. Uma forma prática, inteligente e personalizada de encontrar exatamente o que você precisa.


![GIF demonstrativo](/frontend/src/assets/images/exemplo.gif)

## Funcionalidades  

- Formulário interativo dividido em etapas (wizard)  
- Seleção de **preferências** e **funcionalidades**  
- Algoritmo de recomendação que analisa e ranqueia produtos  
- Exibição dos **3 melhores produtos recomendados**  
- Layout responsivo com **React + Tailwind CSS**  
- Componentização para facilitar manutenção e reuso  

## O que eu desenvolvi

Durante o desafio, eu:

- Desenvolvi um algoritmo de recomendação que seleciona 1 ou até 3 melhores produtos com base em preferências e funcionalidades
- Criei um formulário multi-etapas para guiar o usuário no processo
- Estruturei a aplicação em componentes reutilizáveis e organizados
- Modelei a interface com Tailwind CSS, garantindo responsividade
- Implementei um stepper para acompanhar o progresso do usuário
- Implementei mais cenários de testes 

## Tecnologias Utilizadas

Este projeto utiliza as seguintes tecnologias principais:

- React.js: Para o desenvolvimento do front-end
- json-server: Para simular um servidor RESTful com dados de produtos
- Tailwind CSS: Para estilização e layout responsivo

### Versão do Node.js

Este projeto requer Node.js versão 18.3 ou superior. Se você não tem essa versão instalada, siga as instruções abaixo para instalá-la usando `n` ou `nvm`.

#### Usando `n` (Node Version Manager):

1. Instale `n` globalmente (caso ainda não tenha): npm install -g n

2. Instale e use a versão 18.3 do Node.js: n 18.3

#### Usando `nvm` (Node Version Manager):

1. Instale `nvm` (caso ainda não tenha) seguindo as instruções em: https://github.com/nvm-sh/nvm

2. Instale e use a versão 18.3 do Node.js: nvm install 18.3 & nvm use 18.3

Após instalar a versão correta do Node.js, você pode prosseguir com a instalação das dependências do projeto e iniciar o desenvolvimento.

## Como Executar

1. Clone o repositório: `git clone <URL_DO_REPOSITORIO>`
2. Instale as dependências: `yarn install`
3. Para instalar o projeto, execute o script `./install.sh` 
4. Inicie a aplicação: `yarn start`

### Scripts Disponíveis

- `start`: Inicia a aplicação React em modo de desenvolvimento.
- `start:frontend`: Inicia apenas a parte frontend da aplicação em modo de desenvolvimento.
- `start:backend`: Inicia apenas a parte backend da aplicação em modo de desenvolvimento.
- `dev`: Inicia simultaneamente a parte frontend e backend da aplicação em modo de desenvolvimento.

## Autor

Desenvolvido por Ana Canto

## Licença

Este projeto está licenciado sob a [Licença MIT](LICENSE).
