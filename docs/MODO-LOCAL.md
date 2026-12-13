# Modo local — o CRM sem API, sem banco e sem docker

O front roda sozinho: **nenhuma requisição sai do navegador**. Tudo o que a tela pede a
`/api` é respondido dentro da própria aba e guardado em `localStorage`. Criar, editar,
mover e excluir funcionam e sobrevivem ao recarregar a página.

## Onde fica

| Arquivo                                     | Papel                                                                                                    |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `src/app/nucleo/local/interceptor-local.ts` | Intercepta todo `/api` do `HttpClient` e responde sem rede                                               |
| `src/app/nucleo/local/api-local.ts`         | Casa a rota, decide a operação e monta a resposta                                                        |
| `src/app/nucleo/local/catalogo-local.ts`    | As 476 rotas do front: modo, forma da resposta e coleção de cada uma                                     |
| `src/app/nucleo/local/armazem-local.ts`     | O banco: coleções e valores avulsos em `localStorage` (`crmbrl.local.v1`)                                |
| `src/app/nucleo/local/semente-local.ts`     | Dados de demonstração (usuários, setores, funis, negócios, contatos, empresas, atividades, notificações) |
| `src/app/nucleo/local/derivados-local.ts`   | Leituras calculadas a partir do banco (métricas do funil, painéis do BI, agenda, atividades agrupadas)   |
| `src/app/nucleo/local/socket-local.ts`      | Socket falso: conecta na hora e não recebe nada de fora                                                  |

## O que está comentado (e como religar)

| Conexão                     | Arquivo                               | Como voltar                                                                    |
| --------------------------- | ------------------------------------- | ------------------------------------------------------------------------------ |
| API (`/api/v1`)             | `src/app/app.config.ts`               | Trocar a linha do `provideHttpClient` pela que está comentada logo abaixo dela |
| Tempo real (Socket.IO)      | `src/app/nucleo/tempo-real/socket.ts` | Trocar a fábrica `FABRICA_SOCKET` pela comentada no fim do arquivo             |
| Repasse `/api` do Caddy     | `Caddyfile`                           | Descomentar o bloco `@api` / `reverse_proxy`                                   |
| `API_UPSTREAM` do container | `Dockerfile`                          | Descomentar o `ENV API_UPSTREAM`                                               |
| Proxy do dev server         | `proxy.conf.json`                     | Repor `{"/api": {"target": "http://localhost:3000", "ws": true}}`              |
| Contas na tela de entrar    | `nucleo/local/interceptor-local.ts`   | Pôr `MODO_LOCAL = false` (some o bloco "entrar como" do `/entrar`)             |

Nada do código das telas mudou: os 35 serviços `*.api.ts` continuam chamando `HttpClient`
como antes. Religar a API é desfazer as seis linhas acima.

## Entrar e sair

O modo local tem **uma conta por papel**, com os usuários da semente. O e-mail escolhe de quem
é a sessão; a senha é a mesma para todas (`SENHA_LOCAL`, em `semente-local.ts`):

| Papel   | Conta                 | O que muda na tela                                              |
| ------- | --------------------- | --------------------------------------------------------------- |
| Admin   | `ana@brl.com.br`      | tudo: usuários, auditoria, logs, integrações, os três funis     |
| C-level | `marcos@brl.com.br`   | os três funis e a auditoria; não gerencia usuários              |
| Líder   | `carla@brl.com.br`    | só o funil Comercial; equipe, rodízio e passagens do setor      |
| Líder   | `beatriz@brl.com.br`  | só o funil Marketing (sem configurar Atendimento, R12)          |
| Líder   | `fernanda@brl.com.br` | só o funil Customer Success                                     |
| Membro  | `joao@brl.com.br`     | só o funil Comercial e o que é dele; sem Chatbot nem Prospecção |

A tela `/entrar` lista essas contas num bloco "Modo local · entrar como": um clique preenche o
formulário e entra. Digitar outra senha ou um e-mail que não existe devolve o mesmo **401**
genérico da API de verdade (R2.3), e a tela mostra o aviso de tentativas.

**Sair** (menu da conta → Sair) apaga a sessão de verdade: `POST auth/sair` zera o avulso
`auth/eu|`, e a partir daí `GET auth/eu` responde **401** até alguém entrar de novo. Sem isso o
app voltaria logado no recarregamento. As permissões de cada perfil são calculadas a partir do
papel em `permissoesDoPapel()`, espelhando o que a `crmbrl-api` faz
(`comum/dominio/permissoes.ts`).

## Como as rotas são atendidas

O catálogo guarda, para cada `MÉTODO caminho`, uma tupla `[modo, forma, coleção, posição do id]`:

- **modo** — `lista`, `item`, `criar`, `atualizar`, `remover`, `acao`, `ler`, `mesclar`, `limpar`;
- **forma** — como a resposta é embrulhada: `pagina` (`{itens, total, pagina, porPagina}`),
  `cursor`, `lista`, `envelope`, `objeto` ou `vazio`.

Antes do catálogo, duas tabelas têm prioridade em `api-local.ts`:

- `ESPECIAIS` — login, `auth/eu`, sair, foto do usuário;
- `DERIVADOS` — leituras calculadas (ex.: `funis/:id/metricas` soma os negócios do funil).

Uma rota que não casa com nada devolve uma página vazia (GET) ou o próprio corpo com um id
(escrita): a tela mostra o estado vazio em vez de quebrar.

Filtros da query viram filtro no banco, inclusive por vínculo: `?contatoId=c-marina` casa
com `contato.id`. Paginação, busca por texto e ordenação também valem.

## Dados de demonstração

A semente roda na primeira requisição e grava a versão em `semente.versao`. Entra logado
como **Ana Ribeiro (Admin)**, com 6 usuários, 3 setores, 2 funis, 12 negócios, 5 contatos,
3 empresas, 5 atividades e 3 notificações.

Quando `VERSAO_SEMENTE` muda (`semente-local.ts`), a semente é **reaplicada por cima**: as
coleções de demonstração voltam ao estado original e o que tiver sido criado nelas se perde.
Suba a versão só ao mudar os dados de exemplo.

Para recomeçar do zero, no console do navegador:

```js
localStorage.removeItem('crmbrl.local.v1');
location.reload();
```

Ou, de dentro do app, `recomecarComDadosDeDemonstracao()` de `nucleo/local/semente-local`.

## Limites conhecidos

- Só o `HttpClient` do Angular passa pelo interceptor. Um `fetch()` escrito à mão na página
  vai para a rede e falha.
- As regras de permissão por papel são as do perfil semeado (Admin vê tudo); o banco local
  não recorta por escopo como a API faz.
- Telas de infraestrutura (saúde do sistema, logs técnicos, auditoria) respondem com dados
  de exemplo, não com medidas reais.
