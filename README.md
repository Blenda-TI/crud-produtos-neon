<div align="center">

# 📱 Catálogo de Produtos — CRUD Mobile

**Avaliação Prática • Programação para Dispositivos Móveis**  
Faculdade de Educação Tecnológica do Estado do Rio de Janeiro (**FAETERJ — Unidade Barra Mansa**)

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/NeonDB_PostgreSQL-00E599?style=for-the-badge&logo=postgresql&logoColor=000000)

</div>

---

## 📋 Sobre o Projeto

Aplicação mobile desenvolvida em **React Native com Expo** conectada a um banco de dados PostgreSQL na nuvem (**NeonDB**) por meio de uma API REST intermediária em **Node.js + Express**.

### Funcionalidades Implementadas
* **Cadastro de Produtos (`POST`)**: Formulário com validação de campos (*Nome* e *Preço*) e botão **Salvar** que persiste os dados no banco em nuvem.
* **Listagem Dinâmica (`GET`)**: Exibição dos produtos cadastrados utilizando o componente otimizado `FlatList`.
* **Exclusão Segura (`DELETE`)**: Botão **Excluir** em cada item com caixa de confirmação (`Alert`), removendo o registro do NeonDB e atualizando a lista automaticamente.
* **Estilização Modularizada**: Estilos isolados em arquivo próprio (`styles.js`) para manter o código limpo e organizado.

---

## 🏗️ Arquitetura e Estrutura de Pastas

Para garantir a segurança das credenciais do banco de dados, o aplicativo mobile não se comunica diretamente com o PostgreSQL, utilizando uma API Node.js como camada intermediária:

```text
App React Native (Expo Go) ──HTTP/JSON──▶ API Node + Express ──SQL (pg)──▶ NeonDB (Nuvem)
Plaintext
crud-produtos-neon/
├── api-produtos/          # Back-end REST (Node.js + Express)
│   ├── db.js              # Configuração do Pool de conexões com o NeonDB
│   ├── index.js           # Rotas CRUD (/produtos)
│   └── package.json
├── app-produtos/          # Aplicativo Mobile (React Native + Expo)
│   ├── api.js             # Serviço centralizado de requisições HTTP (fetch)
│   ├── App.js             # Tela principal, estados e FlatList
│   ├── styles.js          # Folha de estilos separada (StyleSheet)
│   └── package.json
└── README.md
🗄️ Modelagem do Banco de Dados (NeonDB)
Script SQL executado no SQL Editor do Neon para criação da tabela:

SQL
CREATE TABLE produtos (
  id SERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  preco NUMERIC(10,2) NOT NULL
);


🚀 Como Executar o Projeto

1. Executando o Back-end (api-produtos)
Acesse a pasta da API e instale as dependências:

Bash
cd api-produtos
npm install
Crie um arquivo .env na raiz de api-produtos com a sua Connection String do NeonDB:

Snippet de código
DATABASE_URL=postgresql://usuario:senha@seu-host.aws.neon.tech/neondb?sslmode=require
PORT=3000
Inicie o servidor:

Bash
node index.js
2. Executando o App Mobile (app-produtos)
Em outro terminal, acesse a pasta do aplicativo e instale as dependências:

Bash
cd app-produtos
npm install
No arquivo api.js, altere o IP da constante BASE_URL para o endereço IPv4 da máquina onde a API está rodando:

JavaScript
const BASE_URL = 'http://SEU-IPV4-AQUI:3000';
Inicie o projeto Expo e escaneie o QR Code com o aplicativo Expo Go (com o celular e o computador na mesma rede Wi-Fi):

Bash
npx expo start


👩‍💻 Autora
Blenda Moreira

Sistemas para Internet • FAETERJ-BM