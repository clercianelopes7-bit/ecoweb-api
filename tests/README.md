# Testes de Integração — EcoWeb API

## Objetivo

Validar o funcionamento dos endpoints da API EcoWeb,
verificando os cenários de sucesso e erro, os códigos
HTTP e a padronização das respostas em formato JSON.

## Ferramentas utilizadas

- Node.js
- Node Test Runner (node:test)
- Node Assert (node:assert/strict)
- Fetch API

## Como executar os testes

1. Iniciar o servidor da API:

   node server.js

2. Em outro terminal, executar:

   npm test

A API deve estar disponível em http://localhost:3000.

## Cenários testados

| Nº | Cenário | HTTP | Resultado |
|---|---|---|---|
| 01 | Cadastrar usuário | 201 | Aprovado |
| 02 | Listar usuários | 200 | Aprovado |
| 03 | Buscar usuário por ID | 200 | Aprovado |
| 04 | Realizar login | 200 | Aprovado |
| 05 | Cadastrar conteúdo | 201 | Aprovado |
| 06 | Listar conteúdos | 200 | Aprovado |
| 07 | Buscar conteúdo por ID | 200 | Aprovado |
| 08 | Registrar ação sustentável | 201 | Aprovado |
| 09 | Listar ações sustentáveis | 200 | Aprovado |
| 10 | Cadastro sem dados obrigatórios | 400 | Aprovado |
| 11 | Email duplicado | 409 | Aprovado |
| 12 | Login com senha incorreta | 401 | Aprovado |
| 13 | Login sem senha | 400 | Aprovado |
| 14 | Conteúdo sem dados obrigatórios | 400 | Aprovado |
| 15 | Ação sem dados obrigatórios | 400 | Aprovado |
| 16 | ID de usuário inválido | 400 | Aprovado |
| 17 | ID de conteúdo inválido | 400 | Aprovado |
| 18 | Rota inexistente | 404 | Aprovado |
| 19 | JSON inválido | 400 | Aprovado |

## Resultados da execução

Data: 29/11/2026

- Endpoints validados: 9
- Cenários individuais: 19
- Cenários de sucesso: 9
- Cenários de erro: 10
- Total contabilizado pelo Node.js: 20
- Testes aprovados: 20
- Testes com falha: 0
- Taxa de aprovação: 100%
- Tempo total de execução: 788,1098 ms

O total de 20 testes inclui o teste principal que
agrupa os 19 cenários individuais.

## Segurança e validação

Os testes verificam os campos obrigatórios, as
credenciais de login, a duplicidade de emails,
os códigos HTTP e a ausência do campo senha nas
respostas de cadastro, consulta e autenticação.

## Observações

Os testes utilizam emails exclusivos gerados
automaticamente para evitar conflitos entre execuções.

Cada execução bem-sucedida cria um usuário, um conteúdo
educacional e uma ação sustentável no banco de dados.

Os registros criados não são removidos automaticamente.
Por isso, os testes devem ser executados somente em
ambiente de desenvolvimento ou de testes.

## Conclusão

Todos os cenários previstos foram aprovados, confirmando
o funcionamento dos nove endpoints nos casos testados.

Atividade: API 16 — Validar e testar os endpoints da API.
Projeto EcoWeb — Projeto Integrador II — Entrega 4.