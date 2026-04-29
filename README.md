# Task Manager - Desafio Técnico

Aplicação web simples para gerenciamento de tarefas, desenvolvida como parte do desafio técnico.

---

## Tecnologias utilizadas

### Front-end

* Angular

### Back-end

* ASP.NET Core Web API (C#)

### Banco de Dados

* SQL Server

### ORM

* Entity Framework Core

---

## Funcionalidades

* Listar tarefas
* Criar nova tarefa
* Excluir tarefa
* Persistência em banco de dados
* Integração entre front-end e back-end

---

## Estrutura do projeto

```
task-manager/
 ├── backend/
 └── frontend/
```

---

## Como executar o projeto

### Pré-requisitos

* Node.js instalado
* Angular CLI instalado
* .NET SDK instalado
* SQL Server em execução

---

## Rodando o Back-end

1. Acesse a pasta:

```
cd backend
```

2. Execute o projeto:

```
dotnet run
```

3. A API estará disponível em:

```
http://localhost:5240
```

4. Swagger:

```
http://localhost:5240/swagger
```

---

## Rodando o Front-end

1. Acesse a pasta:

```
cd frontend
```

2. Instale dependências (caso necessário):

```
npm install
```

3. Execute o Angular:

```
ng serve
```

4. A aplicação estará disponível em:

```
http://localhost:4200
```

---

## Testando a aplicação

* Acesse o front-end no navegador
* Crie uma nova tarefa
* Visualize a tarefa na lista
* Teste a exclusão

---

## Observações

* O projeto utiliza uma estrutura simples
* Não foi implementado autenticação
* O layout é básico, conforme solicitado no desafio

---

## Possíveis melhorias

* Implementar edição de tarefas (PUT)
* Adicionar filtro por status
* Melhorar interface do usuário
* Incluir validações de formulário

