# SmartNotes API

API REST de gerenciamento de notas pessoais, desenvolvida como projeto prático da
disciplina de **Gerência de Configuração** (Instituto de Computação - UFAM,
prof. David Fernandes de Oliveira).

## Stack

| Camada     | Tecnologia |
| ---------- | ---------- |
| Runtime    | Node.js    |
| Framework  | Express.js |
| Linguagem  | TypeScript |
| ORM        | Prisma     |
| Banco      | MySQL      |

## Como executar

### Com Docker Compose (recomendado)

```bash
cp .env.example .env        # ajuste as senhas de exemplo
docker compose up -d        # sobe db, api e phpmyadmin
docker compose ps           # db e api devem ficar "healthy"
curl http://localhost:3001/health
docker compose down         # para e remove os containers
```

- API: <http://localhost:3001> (porta definida por `HOST_PORT`)
- phpMyAdmin: <http://localhost:8080> (porta definida por `PMA_PORT`)

O serviço `api` usa o stage `development` do `Dockerfile`, monta o código como
*bind mount* e, ao iniciar, gera o Prisma Client, aplica as migrations
(`prisma migrate deploy`) e roda `npm start` (`tsx watch`).

### Sem Docker

Requer Node.js 24 e um MySQL acessível pela `DATABASE_URL`.

```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm start
```

## Endpoints

Todos os endpoints respondem sob o prefixo `/v1`.

| Método | Rota             | Descrição                  | Respostas                     |
| ------ | ---------------- | -------------------------- | ----------------------------- |
| GET    | `/v1/notes`      | Lista todas as notas       | 200                           |
| POST   | `/v1/notes`      | Cria uma nota              | 201, 400                      |
| GET    | `/v1/notes/:id`  | Retorna uma nota pelo ID   | 200, 404                      |
| PUT    | `/v1/notes/:id`  | Atualiza uma nota          | 200, 400, 404                 |
| DELETE | `/v1/notes/:id`  | Remove uma nota            | 204, 404                      |

Além disso, `GET /health` retorna `{ "status": "ok" }` e é usado pelo healthcheck
do Docker Compose.

Corpo das requisições `POST` e `PUT` (`title` com no máximo 100 caracteres):

```json
{ "title": "Minha nota", "content": "Conteúdo da nota" }
```

Exemplo:

```bash
curl -X POST http://localhost:3001/v1/notes \
  -H 'Content-Type: application/json' \
  -d '{"title":"Minha nota","content":"Conteúdo da nota"}'
```

## Scripts

| Script                   | O que faz                                          |
| ------------------------ | -------------------------------------------------- |
| `npm start`              | Executa a API em modo desenvolvimento (`tsx watch`) |
| `npm run build`          | Compila o TypeScript para `dist/`                  |
| `npm run start:prod`     | Executa a versão compilada (`node dist/index.js`)  |
| `npm run typecheck`      | Checagem de tipos (`tsc --noEmit`)                 |
| `npm run lint`           | ESLint em `src/`                                   |
| `npm run format:check`   | Verifica a formatação com o Prettier               |
| `npm run format`         | Formata o código com o Prettier                    |
| `npm test`               | Testes unitários com o Vitest                      |
| `npm run git-config`     | Aplica nome/e-mail do `.git-config` ao repositório |

## Variáveis de ambiente

Nenhum segredo é versionado. Os valores ficam no arquivo `.env` (ignorado pelo Git);
o arquivo [`.env.example`](.env.example) lista todas as variáveis necessárias com
valores de exemplo que **não** são segredos. A API valida as variáveis ao iniciar
(`src/utils/getEnv.ts`, com `envalid`).

## Itens de configuração

Principais itens de configuração do projeto (versionados no repositório):

| Item                         | Arquivo(s)                                              |
| ---------------------------- | ------------------------------------------------------- |
| Código-fonte                 | `src/`                                                  |
| Dependências e scripts       | `package.json`                                          |
| Versões exatas das dependências | `package-lock.json`                                  |
| Configuração do TypeScript   | `tsconfig.json`                                         |
| Modelo de dados              | `prisma/schema.prisma`                                  |
| Migrations do banco          | `prisma/migrations/`                                    |
| Modelo de variáveis de ambiente | `.env.example`                                       |
| Imagem Docker                | `Dockerfile` (stages `build`, `production`, `development`, `tests`) e `.dockerignore` |
| Docker Compose               | `compose.yml` (db, api, phpmyadmin) e `compose.test.yml` (testes) |
| Workflows do GitHub Actions  | `.github/workflows/*.yml`                               |
| Testes                       | `tests/`                                                |
| Documentação                 | `README.md`, `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md` |
| Linter (ESLint)              | `eslint.config.mjs`                                     |
| Formatador (Prettier)        | `.prettierrc`, `.prettierignore`                        |
| Build e execução             | `npm run build`, `npm run start:prod`, `Dockerfile`     |
| Identidade do Git            | `.git-config`, `scripts/git-config.sh`                  |
| Regras do Git                | `.gitignore`, `.gitattributes`                          |

Artefatos que **não** são versionados: `node_modules/`, `dist/`, `.env`, `coverage/`
e `test-results/` (veja `.gitignore`).

## Controle de versão

- **Commits:** pequenos, coerentes e com mensagens descritivas, no padrão
  *Conventional Commits* em português (`feat:`, `fix:`, `docs:`, `chore:`,
  `refactor:`, `test:`, `ci:`, `style:`).
- **Branches:** mudanças relevantes são feitas em branches próprias
  (`feat/...`, `fix/...`, `chore/...`, `docs/...`, `ci/...`), nomeadas, quando
  houver issue, como `feat/issue-N`. A `main` recebe alterações por merge ou
  pull request e não é usada diretamente para desenvolver.
- **Fluxo com `develop`:** em releases, as features chegam à `develop` por pull
  request, a branch `release/X.Y.Z` leva a versão à `main` e recebe a tag
  anotada `vX.Y.Z`.
- **Versionamento:** [Versionamento Semântico](https://semver.org/lang/pt-BR/)
  (`MAJOR.MINOR.PATCH`).

## Integração contínua (GitHub Actions)

| Workflow                        | Gatilho                                   | O que faz                                                 |
| ------------------------------- | ----------------------------------------- | --------------------------------------------------------- |
| `hello.yml`                     | push na `main` / manual                   | Imprime o nome do aluno                                   |
| `quality.yml`                   | pull request para `main`                  | `typecheck`, ESLint e Prettier                            |
| `test.yml`                      | PR aberto/reaberto para `main` com mudanças em `src/` | Vitest via Docker Compose (Linux) e `npm test` em Ubuntu e Windows; em caso de falha, envia os relatórios como artefato |
| `build.yml`                     | push na `main` / manual                   | Compila o projeto e publica `dist/` como artefato         |

## Gerenciamento de mudanças

- Toda mudança nasce de uma **issue**, aberta a partir dos templates de
  *bug report* ou *feature request* (`.github/ISSUE_TEMPLATE/`), com labels de
  tipo e prioridade.
- A implementação é feita em uma branch a partir da issue e entregue por
  **pull request** (`Closes #N` na descrição), revisado por outra pessoa.
- Versões estáveis recebem **tag anotada** e uma **release** no GitHub.

## Identidade do Git (máquinas compartilhadas)

Em máquinas dos laboratórios, rode `npm run git-config` depois do `git clone`.
O script lê `.git-config` (somente nome e e-mail) e grava `user.name`,
`user.email` e `core.editor` em `.git/config`, sem alterar a configuração global.
**Nunca** salve tokens ou senhas nesse arquivo.

## Notas técnicas

- O `Dockerfile` segue exatamente o apresentado nos slides. O stage `production`
  instala só as dependências de produção e copia `dist/`; para executá-lo é preciso
  que o Prisma Client esteja disponível na imagem (o stage de desenvolvimento o gera
  no `command` do `compose.yml`).
- A versão do Prisma é a `6.19.2`, indicada nos slides (`prisma init` com
  `datasource-provider mysql`).
Teste
A
B
C
D
