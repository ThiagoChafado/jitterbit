# API de Pedidos

API REST simples desenvolvida com **Node.js**, **Express** e **PostgreSQL** para gerenciamento de pedidos.

---

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

* **Node.js**
* **npm**
* **PostgreSQL**

---

## 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd orders-api
```

---

## 2. Instalar as dependências

```bash
npm install
```

---

## 3. Criar o banco de dados

Abra o PostgreSQL e execute:

```sql
CREATE DATABASE ordersdb;
```

Conecte ao banco:

```sql
\c ordersdb
```

Crie as tabelas necessárias:

```sql
CREATE TABLE "Order" (
    "orderId" VARCHAR(255) PRIMARY KEY,
    "value" NUMERIC NOT NULL,
    "creationDate" TIMESTAMP NOT NULL
);

CREATE TABLE "Items" (
    id SERIAL PRIMARY KEY,
    "orderId" VARCHAR(255),
    "productId" INTEGER,
    "quantity" INTEGER,
    "price" NUMERIC,
    FOREIGN KEY ("orderId") REFERENCES "Order"("orderId") ON DELETE CASCADE
);
```

---

## 4. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto.

Exemplo de configuração:

```
DB_USER=postgres
DB_HOST=localhost
DB_NAME=ordersdb
DB_PASSWORD=postgres
DB_PORT=5432
PORT=3000
```

Essas variáveis serão utilizadas para configurar a conexão com o banco de dados e a porta do servidor.

---

## 5. Executar a aplicação

Inicie o servidor com:

```bash
node src/server.js
```

O servidor será iniciado em:

```
http://localhost:3000
```

---

## 6. Exemplo de requisição para criar um pedido

```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--data '{
"numeroPedido": "v10089015vdb-01",
"valorTotal": 10000,
"dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
"items": [
{
"idItem": "2434",
"quantidadeItem": 1,
"valorItem": 1000
}
]
}'
```
