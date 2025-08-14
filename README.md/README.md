# API de E-commerce Simples

Uma API RESTful de backend construída com Node.js e Express.js para gerenciar produtos e usuários, com autenticação segura via JWT.

## 🚀 Tecnologias Utilizadas

* **Node.js**: Ambiente de execução JavaScript.
* **Express.js**: Framework para construção de APIs e aplicações web.
* **MongoDB**: Banco de dados NoSQL para persistência de dados.
* **Mongoose**: ODM (Object Data Modeling) para interação com o MongoDB.
* **JSON Web Token (JWT)**: Para autenticação e autorização de usuários.
* **Bcrypt**: Para criptografia de senhas.
* **Dotenv**: Para gerenciar variáveis de ambiente.

## ✨ Funcionalidades e Endpoints

A API possui as seguintes funcionalidades, acessíveis através da rota base `/api`.

| Método | Endpoint                    | Descrição                                 | Protegida |
| :----- | :-------------------------- | :---------------------------------------- | :-------- |
| `POST` | `/users/register`           | Cria um novo usuário.                     | Não       |
| `POST` | `/users/login`              | Autentica um usuário e retorna um token.  | Não       |
| `POST` | `/products`                 | Cria um novo produto.                     | Sim (Token) |
| `GET`  | `/products`                 | Retorna todos os produtos.                | Não       |
| `GET`  | `/products/:id`             | Retorna um produto específico pelo ID.    | Não       |
| `PUT`  | `/products/:id`             | Atualiza um produto.                      | Sim (Dono) |
| `DELETE`| `/products/:id`            | Deleta um produto.                        | Sim (Dono) |

## 🛠️ Configuração e Instalação

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    cd seu-repositorio
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configurar variáveis de ambiente:**
    Crie um arquivo `.env` na raiz do projeto e adicione suas credenciais do MongoDB Atlas e sua chave secreta do JWT.
    
    ```bash
    MONGO_URL=sua_url_de_conexao_do_mongodb
    JWT_SECRET=sua_chave_secreta_aqui
    ```

4.  **Execute a aplicação:**
    ```bash
    node index.js
    ```
    O servidor estará rodando em `http://localhost:3000`.

## 🔒 Exemplos de Uso (Postman)

Aqui estão exemplos de como interagir com os principais endpoints da API.

#### 1. Registrar um Novo Usuário

* **Método:** `POST`
* **Endpoint:** `/api/users/register`
* **Corpo (JSON):**
    ```json
    {
      "name": "Jane Doe",
      "email": "jane.doe@example.com",
      "password": "umaSenhaSegura"
    }
    ```
* **Descrição:** Cria um novo usuário. A resposta retorna o objeto do usuário e um token de autenticação.

---

#### 2. Fazer Login e Obter um Token

* **Método:** `POST`
* **Endpoint:** `/api/users/login`
* **Corpo (JSON):**
    ```json
    {
      "email": "jane.doe@example.com",
      "password": "umaSenhaSegura"
    }
    ```
* **Descrição:** Autentica um usuário existente. Em caso de sucesso, retorna um token de acesso para ser usado em rotas protegidas.

---

#### 3. Criar um Produto (Rota Protegida)

* **Método:** `POST`
* **Endpoint:** `/api/products`
* **Headers:**
    * `Authorization`: `Bearer <cole_seu_token_aqui>`
* **Corpo (JSON):**
    ```json
    {
      "name": "Headphones Bluetooth",
      "description": "Fone de ouvido sem fio de alta qualidade.",
      "price": 250.00,
      "stock": 50
    }
    ```
* **Descrição:** Cria um novo produto, mas **apenas se** um token de autenticação válido for fornecido no cabeçalho. O produto será associado ao usuário que fez a requisição.

---

#### 4. Listar Todos os Produtos

* **Método:** `GET`
* **Endpoint:** `/api/products`
* **Descrição:** Retorna uma lista de todos os produtos cadastrados na API.

---

#### 5. Obter um Produto por ID

* **Método:** `GET`
* **Endpoint:** `/api/products/<ID_DO_PRODUTO>`
* **Descrição:** Retorna um único produto com base no ID fornecido na URL.

---

#### 6. Atualizar um Produto por ID (Rota Protegida)

* **Método:** `PUT`
* **Endpoint:** `/api/products/<ID_DO_PRODUTO>`
* **Headers:**
    * `Authorization`: `Bearer <cole_seu_token_aqui>`
* **Corpo (JSON):**
    ```json
    {
      "price": 299.99
    }
    ```
* **Descrição:** Atualiza um produto existente. **Apenas o dono do produto pode realizar a atualização.**

---

#### 7. Deletar um Produto por ID (Rota Protegida)

* **Método:** `DELETE`
* **Endpoint:** `/api/products/<ID_DO_PRODUTO>`
* **Headers:**
    * `Authorization`: `Bearer <cole_seu_token_aqui>`
* **Descrição:** Remove um produto da base de dados. **Apenas o dono do produto pode realizar a exclusão.**