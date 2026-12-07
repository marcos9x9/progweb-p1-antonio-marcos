# Testes da API TaskFlow

**Base URL:** `http://localhost:3000`

Todos os testes abaixo foram executados utilizando o Thunder Client.

## 1. API e usuários

| Nº | Método | Endpoint | Resultado esperado | Resultado |
|---|---|---|---|---|
| 1 | GET | `/` | 200 - API funcionando | Aprovado |
| 2 | POST | `/usuarios` | 201 - Usuário criado | Aprovado |
| 3 | POST | `/usuarios` | 201 - Segundo usuário criado | Aprovado |
| 4 | POST | `/usuarios` | 409 - E-mail duplicado | Aprovado |
| 5 | POST | `/usuarios` | 400 - Nome obrigatório | Aprovado |
| 6 | GET | `/usuarios` | 200 - Listagem de usuários | Aprovado |
| 7 | GET | `/usuarios/1` | 200 - Usuário encontrado | Aprovado |
| 8 | PUT | `/usuarios/1` | 200 - Usuário atualizado | Aprovado |
| 9 | GET | `/usuarios/99` | 404 - Usuário não encontrado | Aprovado |

## 2. Projetos

| Nº | Método | Endpoint | Resultado esperado | Resultado |
|---|---|---|---|---|
| 10 | POST | `/projetos` | 201 - Projeto criado | Aprovado |
| 11 | POST | `/projetos` | 201 - Segundo projeto criado | Aprovado |
| 12 | POST | `/projetos` | 201 - Projeto de outro usuário | Aprovado |
| 13 | POST | `/projetos` | 422 - Usuário inexistente | Aprovado |
| 14 | POST | `/projetos` | 400 - Nome obrigatório | Aprovado |
| 15 | GET | `/projetos` | 200 - Listagem de projetos | Aprovado |
| 16 | GET | `/projetos?usuarioId=1` | 200 - Projetos filtrados por usuário | Aprovado |
| 17 | PUT | `/projetos/1` | 200 - Projeto atualizado | Aprovado |
| 18 | PUT | `/projetos/1` | 422 - Usuário inexistente | Aprovado |
| 19 | DELETE | `/projetos/3` | 204 - Projeto excluído | Aprovado |
| 20 | GET | `/projetos/3` | 404 - Projeto não encontrado | Aprovado |

## 3. Exclusão de usuários

| Nº | Método | Endpoint | Resultado esperado | Resultado |
|---|---|---|---|---|
| 21 | DELETE | `/usuarios/2` | 204 - Usuário excluído | Aprovado |
| 22 | GET | `/usuarios/2` | 404 - Usuário não encontrado | Aprovado |

## 4. Regras de negócio verificadas

- Nome e e-mail obrigatórios para usuários.
- E-mail único entre usuários cadastrados.
- Nome e usuário responsável obrigatórios para projetos.
- Projeto deve pertencer a um usuário existente.
- Filtragem de projetos pelo identificador do usuário.
- Tratamento de registros inexistentes.
- Respostas HTTP adequadas para operações CRUD.

## 5. Relacionamento

Foi implementado o relacionamento 1:N entre Usuario e Projeto:

- Um usuário pode possuir vários projetos.
- Cada projeto pertence a um único usuário.
- A propriedade `usuarioId` representa a chave estrangeira.

## 6. Resultado final

Os 22 testes foram executados com sucesso utilizando o Thunder Client.

**Status geral: APROVADO.**
