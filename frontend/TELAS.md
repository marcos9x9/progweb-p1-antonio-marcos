# TaskFlow - Documentação das telas

## 1. Pré-requisitos

- Backend iniciado na porta 3000.
- Frontend iniciado na porta 5500.
- Acessar http://localhost:5500.

## 2. Tela de Usuários

| Estado | Como reproduzir | Resultado esperado |
|---|---|---|
| Carregamento | Recarregar a página com a rede limitada pelo DevTools | Exibe "Carregando usuários..." |
| Erro | Parar o backend e recarregar a página | Exibe mensagem de falha na comunicação com a API |
| Lista vazia | Iniciar o backend sem usuários cadastrados | Exibe "Nenhum usuário cadastrado." |
| Sucesso | Cadastrar um usuário válido | Usuário aparece na tabela |
| Erro de regra | Cadastrar um e-mail já utilizado | Exibe "E-mail já cadastrado" |

## 3. Tela de Projetos

| Estado | Como reproduzir | Resultado esperado |
|---|---|---|
| Carregamento | Recarregar a página com a rede limitada pelo DevTools | Exibe "Carregando projetos..." |
| Erro | Parar o backend e recarregar a página | Exibe mensagem de falha na comunicação com a API |
| Lista vazia | Iniciar o backend sem projetos cadastrados | Exibe "Nenhum projeto encontrado." |
| Sucesso | Cadastrar um projeto associado a um usuário | Projeto aparece na tabela com o nome do responsável |
| Filtro | Selecionar um usuário no filtro | Exibe somente os projetos daquele usuário |

## 4. Operações CRUD

### Usuários
- Cadastrar usuário.
- Listar usuários.
- Editar usuário.
- Excluir usuário.

### Projetos
- Cadastrar projeto.
- Listar projetos.
- Editar projeto.
- Excluir projeto.

## 5. Segurança

Foi realizado teste com conteúdo HTML no campo de nome do usuário.

Resultado esperado: o conteúdo é exibido como texto, sem executar scripts, pois os dados são inseridos na interface com `textContent` e `createElement`, sem utilizar `innerHTML`.

## 6. Arquitetura

- `api.js`: comunicação HTTP com o backend.
- `services/`: operações de cada entidade.
- `state/store.js`: gerenciamento do estado da aplicação.
- `ui/`: renderização das telas.
- `main.js`: integração entre serviços, estado e interface.
