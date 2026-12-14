# Arquitetura — crmbrl

## Contexto

<!-- Escreva aqui, a mao, o porque das decisoes. Esta secao nunca e sobrescrita. -->

Interface web do CRM BRL (marca "Aquiles"). Aplicação Angular standalone, zoneless e
OnPush, que conversa com a `crmbrl-api` por HTTP/JSON e por Socket.IO; não tem
persistência nem regra de negócio própria.

Fluxo de inicialização:

1. `src/main.ts` chama `bootstrapApplication(App, appConfig)` — sem `AppModule`.
2. `src/app/app.config.ts` registra os providers (roteador com preload próprio,
   `HttpClient` com interceptores, tema, avisos, tempo real).
3. `src/app/app.routes.ts` monta três camadas: a casca de acesso (`/entrar`,
   recuperação de senha), a casca autenticada (`layout/casca.ts`) e, dentro dela, uma
   rota por módulo com `loadChildren` apontando para `paginas/<area>/*.routes.ts`.
4. `exigirSessao` + `acessoAoModulo` guardam cada página: o módulo dono da URL sai de
   `nucleo/modulos.ts`, que também alimenta o menu, a busca e as telas "em breve".

### Navegação (dezembro de 2026)

O menu lateral mostra só os módulos sem `foraDoMenu`. Quatro áreas deixaram de ter
item próprio e passaram a viver dentro de outra:

- **Chat da equipe** mora na barra superior (`layout/chat-topo.ts`): botão com o balão
  vermelho de não lidas (evento `nao-lidas` do tempo real) e um painel suspenso com os
  canais; `/chat` continua existindo como tela cheia.
- **Prospecção com IA** e **Automações** são páginas do Chatbot
  (`/chatbot/prospeccao`, `/chatbot/automacoes`), com um comutador em pílulas na casca
  `paginas/chatbot/casca-chatbot.ts`.
- **Financeiro** é a seção financeira do BI (`/bi/financeiro/contratos|parcelas|regua`);
  os indicadores vêm do próprio painel do BI, e o que era duplicado na antiga tela de
  indicadores financeiros saiu — só o cartão "clientes com risco de cancelar"
  sobreviveu, em `paginas/financeiro/clientes-em-risco.ts`.
- **Administração** virou um bloco de seções de Configurações (`/configuracoes/auditoria`,
  `logs`, `duvidas`, `saude`); as telas continuam em `paginas/administracao/`.

As rotas antigas (`/prospeccao`, `/automacoes`, `/financeiro/…`, `/administracao/…`)
seguem valendo como `redirectTo`, porque a API grava esses links em notificações.

### Integração com a API

A `crmbrl-api` (NestJS) vive em um repositório separado, com ciclo de release próprio.
Não há pacote compartilhado nem tipo importado de um lado para o outro: o contrato
entre os dois é só o HTTP (prefixo `/api/v1`, montado em `nucleo/api/api.ts`) e os
eventos de Socket.IO (`nucleo/tempo-real/`). Em desenvolvimento, o Caddy faz o proxy
de `/api` para a API local.

## Inventario tecnico

<!-- doc-updater:inicio — gerado automaticamente, nao edite a mao -->

> Atualizado por `tools/doc-updater` em 13/12/2026, 17:52 a partir do commit `14b91f7`.

### Resumo

| Item | Valor |
| --- | --- |
| Projeto | `crm` |
| Versao | 0.0.0 |
| Framework | Angular ^22.2.0 |
| Papel | Front-end / SPA |
| Gerenciador de pacotes | npm |
| Arquivos versionaveis | 1.244 |
| Linhas de codigo | 248.357 |
| Arquivos de teste | 288 |
| Branch | vitrine |
| Commit documentado | `14b91f7` |
| Repositorio remoto | https://github.com/syluxTI/crm.git |


### Topologia

```mermaid
flowchart LR
  Navegador["Navegador"] --> Este["crm<br/>Angular"]
  Este -- HTTP/JSON --> Api["API do CRM"]
```

### Estrutura de pastas

| Caminho | Arquivos |
| --- | --- |
| `src/app` | 1167 |
| `(raiz)` | 20 |
| `public/fonts` | 15 |
| `public/assets` | 13 |
| `public/icones` | 5 |
| `src/styles` | 5 |
| `src` | 4 |
| `exemplos/modal` | 3 |
| `exemplos/range` | 3 |
| `public` | 3 |
| `exemplos/button` | 2 |
| `public/marca` | 2 |
| `public/ligacoes` | 1 |
| `public/vidro` | 1 |


### Componentes

| Componente | Seletor | Template | Arquivo |
| --- | --- | --- | --- |
| `PaginaFalsa` | — | inline | `src/app/app.spec.ts` |
| `App` | `app-root` | `./app.html` | `src/app/app.ts` |
| `Ajuda` | `app-ajuda` | `./ajuda.html` | `src/app/layout/ajuda/ajuda.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/barra-superior.spec.ts` |
| `BarraSuperior` | `app-barra-superior` | `./barra-superior.html` | `src/app/layout/barra-superior.ts` |
| `CascaAcesso` | `app-casca-acesso` | inline | `src/app/layout/casca-acesso.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/casca.spec.ts` |
| `QuadroFalso` | — | inline | `src/app/layout/casca.spec.ts` |
| `Casca` | `app-casca` | `./casca.html` | `src/app/layout/casca.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/chat-topo.spec.ts` |
| `ChatTopo` | `app-chat-topo` | `./chat-topo.html` | `src/app/layout/chat-topo.ts` |
| `FaixaPwa` | `app-faixa-pwa` | inline | `src/app/layout/faixa-pwa.ts` |
| `IndicadorConexao` | `app-indicador-conexao` | inline | `src/app/layout/indicador-conexao.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/menu-conta.spec.ts` |
| `MenuConta` | `app-menu-conta` | `./menu-conta.html` | `src/app/layout/menu-conta.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/menu-lateral.spec.ts` |
| `Hospedeiro` | — | inline | `src/app/layout/menu-lateral.spec.ts` |
| `MenuLateral` | `app-menu-lateral` | `./menu-lateral.html` | `src/app/layout/menu-lateral.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/navegacao-inferior.spec.ts` |
| `NavegacaoInferior` | `app-navegacao-inferior` | `./navegacao-inferior.html` | `src/app/layout/navegacao-inferior.ts` |
| `PaginaFalsa` | — | inline | `src/app/layout/notificacoes.spec.ts` |
| `Notificacoes` | `app-notificacoes` | `./notificacoes.html` | `src/app/layout/notificacoes.ts` |
| `SemAcesso` | `app-sem-acesso` | inline | `src/app/layout/sem-acesso.ts` |
| `AvisoRecebida` | `app-aviso-recebida` | inline | `src/app/layout/tresc-plus/aviso-recebida.ts` |
| `BarraLigacaoTresc` | `app-barra-ligacao-tresc` | inline | `src/app/layout/tresc-plus/barra-ligacao-tresc.ts` |
| `BotaoLigarTresc` | `app-botao-ligar-tresc` | inline | `src/app/layout/tresc-plus/botao-ligar-tresc.ts` |
| `PainelAgente` | `app-painel-agente` | `./painel-agente.html` | `src/app/layout/tresc-plus/painel-agente.ts` |
| `BotaoWhatsapp` | `app-botao-whatsapp` | inline | `src/app/layout/whatsapp/botao-whatsapp.ts` |
| `Vazia` | — | inline | `src/app/nucleo/api/interceptor-erros.spec.ts` |
| `Vazia` | — | inline | `src/app/nucleo/recarga.spec.ts` |
| `CartaoQualificacao` | `app-cartao-qualificacao` | `./cartao-qualificacao.html` | `src/app/nucleo/sdr/cartao-qualificacao.ts` |
| `FaixaSdr` | `app-faixa-sdr` | inline | `src/app/nucleo/sdr/faixa-sdr.ts` |
| `SeloIa` | `app-selo-ia` | inline | `src/app/nucleo/sdr/selo-ia.ts` |
| `SeloTemperatura` | `app-selo-temperatura` | inline | `src/app/nucleo/sdr/selo-temperatura.ts` |
| `Pagina` | — | inline | `src/app/nucleo/sessao/guardas.spec.ts` |
| `TelaFalsa` | — | inline | `src/app/nucleo/tempo-real/tempo-real.service.spec.ts` |
| `PaginaDestino` | — | inline | `src/app/paginas/acesso/acesso-de-teste.ts` |
| `AvisoAcesso` | `app-aviso-acesso` | inline | `src/app/paginas/acesso/aviso-acesso.ts` |
| `DefinirSenha` | `app-definir-senha` | inline | `src/app/paginas/acesso/definir-senha.ts` |
| `Entrar` | `app-entrar` | `./entrar.html` | `src/app/paginas/acesso/entrar.ts` |
| `EsqueciSenha` | `app-esqueci-senha` | `./esqueci-senha.html` | `src/app/paginas/acesso/esqueci-senha.ts` |
| `MolduraAcesso` | `app-moldura-acesso` | inline | `src/app/paginas/acesso/moldura-acesso.ts` |
| `RedefinirSenha` | `app-redefinir-senha` | inline | `src/app/paginas/acesso/redefinir-senha.ts` |
| `RegrasSenha` | `app-regras-senha` | inline | `src/app/paginas/acesso/regras-senha.ts` |
| `SenhaPorLink` | `app-senha-por-link` | `./senha-por-link.html` | `src/app/paginas/acesso/senha-por-link.ts` |
| `CascaFalsa` | — | inline | `src/app/paginas/acesso/trocar-senha.spec.ts` |
| `TrocarSenha` | `app-trocar-senha` | `./trocar-senha.html` | `src/app/paginas/acesso/trocar-senha.ts` |
| `Auditoria` | `app-auditoria` | `./auditoria.html` | `src/app/paginas/administracao/auditoria.ts` |
| `Duvidas` | `app-duvidas` | inline | `src/app/paginas/administracao/duvidas/duvidas.ts` |
| `HistoricoDuvidas` | `app-historico-duvidas` | `./historico-duvidas.html` | `src/app/paginas/administracao/duvidas/historico-duvidas.ts` |
| `TemasDuvidas` | `app-temas-duvidas` | inline | `src/app/paginas/administracao/duvidas/temas-duvidas.ts` |
| `FiltroPeriodo` | `app-filtro-periodo` | inline | `src/app/paginas/administracao/filtro-periodo.ts` |
| `LogsTecnicos` | `app-logs-tecnicos` | `./logs-tecnicos.html` | `src/app/paginas/administracao/logs-tecnicos.ts` |
| `Saude` | `app-saude` | `./saude.html` | `src/app/paginas/administracao/saude/saude.ts` |
| `Agenda` | `app-agenda` | `./agenda.html` | `src/app/paginas/agenda/agenda.ts` |
| `OpcoesMeet` | `app-opcoes-meet` | inline | `src/app/paginas/agenda-google/opcoes-meet.ts` |
| `AbasAtendimento` | `app-abas-atendimento` | inline | `src/app/paginas/atendimento/abas-atendimento.ts` |
| `Atendimento` | `app-atendimento` | `./atendimento.html` | `src/app/paginas/atendimento/atendimento.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/atendimento/conversa.spec.ts` |
| `Conversa` | `app-atendimento-conversa` | `./conversa.html` | `src/app/paginas/atendimento/conversa.ts` |
| `CriarNegocio` | `app-criar-negocio` | inline | `src/app/paginas/atendimento/criar-negocio.ts` |
| `EditarEtiquetas` | `app-editar-etiquetas` | inline | `src/app/paginas/atendimento/editar-etiquetas.ts` |
| `HistoricoConversa` | `app-historico-conversa` | inline | `src/app/paginas/atendimento/historico-conversa.ts` |
| `PaginaLigacoes` | `app-pagina-ligacoes` | `./pagina-ligacoes.html` | `src/app/paginas/atendimento/ligacoes/pagina-ligacoes.ts` |
| `ListaConversas` | `app-lista-conversas` | `./lista-conversas.html` | `src/app/paginas/atendimento/lista-conversas.ts` |
| `PainelContato` | `app-painel-contato` | `./painel-contato.html` | `src/app/paginas/atendimento/painel-contato.ts` |
| `PainelLigacao` | `app-painel-ligacao` | `./painel-ligacao.html` | `src/app/paginas/atendimento/painel-ligacao/painel-ligacao.ts` |
| `SeletorTemplate` | `app-seletor-template` | `./seletor-template.html` | `src/app/paginas/atendimento/seletor-template.ts` |
| `Atividades` | `app-atividades` | `./atividades.html` | `src/app/paginas/atividades/atividades.ts` |
| `DetalheAtividade` | `app-detalhe-atividade` | `./detalhe-atividade.html` | `src/app/paginas/atividades/detalhe-atividade.ts` |
| `Anfitriao` | — | inline | `src/app/paginas/atividades/resultado-reuniao.spec.ts` |
| `ResultadoReuniaoModal` | `app-resultado-reuniao` | inline | `src/app/paginas/atividades/resultado-reuniao.ts` |
| `EditorAutomacao` | `app-editor-automacao` | `./editor-automacao.html` | `src/app/paginas/automacoes/editor-automacao.ts` |
| `Anfitriao` | — | inline | `src/app/paginas/bi/analise/analise-modal.spec.ts` |
| `AnaliseIa` | `app-analise-ia` | `./analise-modal.html` | `src/app/paginas/bi/analise/analise-modal.ts` |
| `HistoricoAnalises` | `app-bi-historico-analises` | `./historico-analises.html` | `src/app/paginas/bi/analise/historico-analises.ts` |
| `Bi` | `app-bi` | `./bi.html` | `src/app/paginas/bi/bi.ts` |
| `EditorPainel` | `app-editor-painel` | `./editor-painel.html` | `src/app/paginas/bi/indicadores/editor-painel.ts` |
| `Indicadores` | `app-indicadores` | `./indicadores.html` | `src/app/paginas/bi/indicadores/indicadores.ts` |
| `WidgetIndicador` | `app-widget-indicador` | `./widget-indicador.html` | `src/app/paginas/bi/indicadores/widget-indicador.ts` |
| `PainelBi` | `app-bi-painel` | `./painel-bi.html` | `src/app/paginas/bi/painel-bi.ts` |
| `AcoesMensagem` | `app-chat-acoes-mensagem` | inline | `src/app/paginas/chat/acoes-mensagem.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/chat/canal.spec.ts` |
| `Canal` | `app-chat-canal` | `./canal.html` | `src/app/paginas/chat/canal.ts` |
| `Chat` | `app-chat` | `./chat.html` | `src/app/paginas/chat/chat.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/chat/composicao.spec.ts` |
| `Composicao` | `app-chat-composicao` | `./composicao.html` | `src/app/paginas/chat/composicao.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/chat/detalhes-canal.spec.ts` |
| `HospedeiroAcoes` | — | inline | `src/app/paginas/chat/detalhes-canal.spec.ts` |
| `DetalhesCanal` | `app-chat-detalhes-canal` | `./detalhes-canal.html` | `src/app/paginas/chat/detalhes-canal.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/chat/lista-canais.spec.ts` |
| `ListaCanais` | `app-chat-lista-canais` | `./lista-canais.html` | `src/app/paginas/chat/lista-canais.ts` |
| `NovaDireta` | `app-chat-nova-direta` | inline | `src/app/paginas/chat/nova-direta.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/chat/novo-grupo.spec.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/chatbot/arvore-passos.spec.ts` |
| `Leitura` | — | inline | `src/app/paginas/chatbot/arvore-passos.spec.ts` |
| `ArvorePassos` | `app-arvore-passos` | `./arvore-passos.html` | `src/app/paginas/chatbot/arvore-passos.ts` |
| `CascaChatbot` | `app-casca-chatbot` | inline | `src/app/paginas/chatbot/casca-chatbot.ts` |
| `Chatbot` | `app-chatbot` | `./chatbot.html` | `src/app/paginas/chatbot/chatbot.ts` |
| `EditorFluxo` | `app-editor-fluxo` | `./editor-fluxo.html` | `src/app/paginas/chatbot/editor-fluxo.ts` |
| `FormularioPasso` | `app-formulario-passo` | `./formulario-passo.html` | `src/app/paginas/chatbot/formulario-passo.ts` |
| `HistoricoFluxo` | `app-historico-fluxo` | `./historico-fluxo.html` | `src/app/paginas/chatbot/historico-fluxo.ts` |
| `NovoFluxo` | `app-novo-fluxo` | inline | `src/app/paginas/chatbot/novo-fluxo.ts` |
| `SimuladorFluxo` | `app-simulador-fluxo` | `./simulador.html` | `src/app/paginas/chatbot/simulador.ts` |
| `AppsDeLogin` | `app-apps-de-login` | inline | `src/app/paginas/configuracoes/apps-de-login/apps-de-login.ts` |
| `AssistenteConfig` | `app-assistente-config` | `./assistente-config.html` | `src/app/paginas/configuracoes/assistente-config.ts` |
| `Filas` | `app-config-filas` | `./filas.html` | `src/app/paginas/configuracoes/atendimento/filas.ts` |
| `Horarios` | `app-config-horarios` | `./horarios.html` | `src/app/paginas/configuracoes/atendimento/horarios.ts` |
| `RespostasRapidas` | `app-config-respostas-rapidas` | `./respostas-rapidas.html` | `src/app/paginas/configuracoes/atendimento/respostas-rapidas.ts` |
| `Canais` | `app-config-canais` | `./canais.html` | `src/app/paginas/configuracoes/canais/canais.ts` |
| `CabecalhoCanal` | `app-cabecalho-canal` | inline | `src/app/paginas/configuracoes/canais/comum/cabecalho-canal.ts` |
| `CanalEmail` | `app-canal-email` | `./canal-email.html` | `src/app/paginas/configuracoes/canais/email/canal-email.ts` |
| `CanalMeta` | `app-canal-meta` | `./canal-meta.html` | `src/app/paginas/configuracoes/canais/meta/canal-meta.ts` |
| `CampoCor` | `app-campo-cor` | inline | `src/app/paginas/configuracoes/canais/site/campo-cor.ts` |
| `CanalSite` | `app-canal-site` | `./canal-site.html` | `src/app/paginas/configuracoes/canais/site/canal-site.ts` |
| `ConexaoWhatsapp` | `app-conexao-whatsapp` | `./conexao-whatsapp.html` | `src/app/paginas/configuracoes/canais/whatsapp/conexao-whatsapp.ts` |
| `DetalheWhatsapp` | `app-detalhe-whatsapp` | `./detalhe-whatsapp.html` | `src/app/paginas/configuracoes/canais/whatsapp/detalhe-whatsapp.ts` |
| `NovoNumero` | `app-novo-numero` | inline | `src/app/paginas/configuracoes/canais/whatsapp/novo-numero.ts` |
| `CanalOficial` | `app-canal-oficial` | `./canal-oficial.html` | `src/app/paginas/configuracoes/canais/whatsapp-oficial/canal-oficial.ts` |
| `LigacoesCanal` | `app-ligacoes-canal` | `./ligacoes-canal.html` | `src/app/paginas/configuracoes/canais/whatsapp-oficial/ligacoes-canal.ts` |
| `SemAcessoFalso` | — | inline | `src/app/paginas/configuracoes/configuracoes.spec.ts` |
| `Configuracoes` | `app-configuracoes` | inline | `src/app/paginas/configuracoes/configuracoes.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/desligar-usuario.spec.ts` |
| `DesligarUsuario` | `app-desligar-usuario` | `./desligar-usuario.html` | `src/app/paginas/configuracoes/desligar-usuario.ts` |
| `DisparosConfig` | `app-disparos-config` | `./disparos-config.html` | `src/app/paginas/configuracoes/disparos-config.ts` |
| `Distribuicao` | `app-distribuicao` | `./distribuicao.html` | `src/app/paginas/configuracoes/distribuicao.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/formulario-usuario.spec.ts` |
| `FormularioUsuario` | `app-formulario-usuario` | `./formulario-usuario.html` | `src/app/paginas/configuracoes/formulario-usuario.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/funis/editor-de-acessos.spec.ts` |
| `EditorDeAcessos` | `app-editor-de-acessos-do-funil` | inline | `src/app/paginas/configuracoes/funis/editor-de-acessos.ts` |
| `HorarioDeTrabalho` | `app-horario-de-trabalho` | inline | `src/app/paginas/configuracoes/horario-de-trabalho.ts` |
| `MeuPerfil` | `app-meu-perfil` | `./meu-perfil.html` | `src/app/paginas/configuracoes/meu-perfil.ts` |
| `MinhaEquipe` | `app-minha-equipe` | `./minha-equipe.html` | `src/app/paginas/configuracoes/minha-equipe.ts` |
| `Passagens` | `app-passagens` | `./passagens.html` | `src/app/paginas/configuracoes/passagens.ts` |
| `CartaoPush` | `app-preferencias-push` | `./preferencias-push.html` | `src/app/paginas/configuracoes/preferencias-push.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/reativar-usuario.spec.ts` |
| `TemplateFollowUpCanal` | `app-template-follow-up-canal` | inline | `src/app/paginas/configuracoes/sdr/template-follow-up-canal.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/senha-temporaria.spec.ts` |
| `SenhaTemporaria` | `app-senha-temporaria` | inline | `src/app/paginas/configuracoes/senha-temporaria.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/setores-acessos.spec.ts` |
| `SetoresAcessos` | `app-setores-acessos` | inline | `src/app/paginas/configuracoes/setores-acessos.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/configuracoes/setores-formulario.spec.ts` |
| `SetoresConfig` | `app-setores-config` | `./setores.html` | `src/app/paginas/configuracoes/setores.ts` |
| `Usuarios` | `app-usuarios` | `./usuarios.html` | `src/app/paginas/configuracoes/usuarios.ts` |
| `AtividadesRelacionadas` | `app-atividades-relacionadas` | `./atividades-relacionadas.html` | `src/app/paginas/contatos/atividades-relacionadas.ts` |
| `BlocoLgpd` | `app-bloco-lgpd` | `./bloco-lgpd.html` | `src/app/paginas/contatos/bloco-lgpd.ts` |
| `CampoEmpresa` | `app-campo-empresa` | inline | `src/app/paginas/contatos/campo-empresa.ts` |
| `CampoEtiquetas` | `app-campo-etiquetas` | inline | `src/app/paginas/contatos/campo-etiquetas.ts` |
| `HospedeiroEtiquetas` | — | inline | `src/app/paginas/contatos/campos.spec.ts` |
| `HospedeiroEmpresa` | — | inline | `src/app/paginas/contatos/campos.spec.ts` |
| `Detalhe` | — | inline | `src/app/paginas/contatos/contatos.spec.ts` |
| `Contatos` | `app-contatos` | `./contatos.html` | `src/app/paginas/contatos/contatos.ts` |
| `Outra` | — | inline | `src/app/paginas/contatos/detalhe-contato.spec.ts` |
| `DetalheContato` | `app-detalhe-contato` | `./detalhe-contato.html` | `src/app/paginas/contatos/detalhe-contato.ts` |
| `Outra` | — | inline | `src/app/paginas/contatos/detalhe-empresa.spec.ts` |
| `DetalheEmpresa` | `app-detalhe-empresa` | `./detalhe-empresa.html` | `src/app/paginas/contatos/detalhe-empresa.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/contatos/formulario-contato.spec.ts` |
| `FormularioContato` | `app-formulario-contato` | `./formulario-contato.html` | `src/app/paginas/contatos/formulario-contato.ts` |
| `FormularioEmpresa` | `app-formulario-empresa` | `./formulario-empresa.html` | `src/app/paginas/contatos/formulario-empresa.ts` |
| `ConferenciaFunis` | `app-conferencia-funis` | `./conferencia-funis.html` | `src/app/paginas/contatos/importar/conferencia-funis.ts` |
| `Importar` | `app-importar-contatos` | `./importar.html` | `src/app/paginas/contatos/importar/importar.ts` |
| `Hospedeiro` | — | inline | `src/app/paginas/contatos/linha-do-tempo.spec.ts` |
| `LinhaDoTempo` | `app-linha-do-tempo` | `./linha-do-tempo.html` | `src/app/paginas/contatos/linha-do-tempo.ts` |
| `ListaEmpresas` | `app-lista-empresas` | `./lista-empresas.html` | `src/app/paginas/contatos/lista-empresas.ts` |
| `ListaPessoas` | `app-lista-pessoas` | `./lista-pessoas.html` | `src/app/paginas/contatos/lista-pessoas.ts` |
| `MeiosDeContato` | `app-meios-de-contato` | inline | `src/app/paginas/contatos/meios-de-contato.ts` |
| `NegociosRelacionados` | `app-negocios-relacionados` | `./negocios-relacionados.html` | `src/app/paginas/contatos/negocios-relacionados.ts` |
| `NovaAtividade` | `app-nova-atividade` | `./nova-atividade.html` | `src/app/paginas/contatos/nova-atividade.ts` |
| `Automacao` | `app-ds-automacao` | `./automacao.html` | `src/app/paginas/design-system/automacao.ts` |
| `Conversas` | `app-ds-conversas` | `./conversas.html` | `src/app/paginas/design-system/conversas.ts` |
| `DesignSystem` | `app-design-system` | `./design-system.html` | `src/app/paginas/design-system/design-system.ts` |
| `Exemplo` | `app-ds-exemplo` | inline | `src/app/paginas/design-system/exemplo.ts` |
| `Formularios` | `app-ds-formularios` | `./formularios.html` | `src/app/paginas/design-system/formularios.ts` |
| `Fundamentos` | `app-ds-fundamentos` | `./fundamentos.html` | `src/app/paginas/design-system/fundamentos.ts` |
| `Listas` | `app-ds-listas` | `./listas.html` | `src/app/paginas/design-system/listas.ts` |
| `Retorno` | `app-ds-retorno` | `./retorno.html` | `src/app/paginas/design-system/retorno.ts` |
| `Secao` | `app-ds-secao` | inline | `src/app/paginas/design-system/secao.ts` |
| `BarraProgresso` | `app-barra-progresso` | inline | `src/app/paginas/disparos/barra-progresso.ts` |
| `EmBreve` | `app-em-breve` | `./em-breve.html` | `src/app/paginas/em-breve/em-breve.ts` |
| `ClientesEmRisco` | `app-clientes-em-risco` | inline | `src/app/paginas/financeiro/clientes-em-risco.ts` |
| `ModalBase` | `app-modal-base` | inline | `src/app/paginas/financeiro/modais-parcela.ts` |
| `ModalBaixa` | `app-modal-baixa` | inline | `src/app/paginas/financeiro/modais-parcela.ts` |
| `ModalRenegociar` | `app-modal-renegociar` | inline | `src/app/paginas/financeiro/modais-parcela.ts` |
| `ModalParcela` | `app-modal-parcela` | inline | `src/app/paginas/financeiro/modais-parcela.ts` |
| `RiscoChurnCartao` | `app-risco-churn` | inline | `src/app/paginas/financeiro/risco-churn.ts` |
| `SugestaoContrato` | `app-sugestao-contrato` | inline | `src/app/paginas/financeiro/sugestao-contrato.ts` |
| `ConfigurarEtapas` | `app-configurar-etapas` | `./configurar-etapas.html` | `src/app/paginas/funis/configurar-etapas.ts` |
| `DetalheNegocio` | `app-detalhe-negocio` | `./detalhe-negocio.html` | `src/app/paginas/funis/detalhe-negocio.ts` |
| `DoisModais` | — | inline | `src/app/paginas/funis/motivo-perda.spec.ts` |
| `MotivoPerda` | `app-motivo-perda` | inline | `src/app/paginas/funis/motivo-perda.ts` |
| `NovoNegocio` | `app-novo-negocio` | `./novo-negocio.html` | `src/app/paginas/funis/novo-negocio.ts` |
| `QuadroFunil` | `app-quadro-funil` | `./quadro.html` | `src/app/paginas/funis/quadro.ts` |
| `RegrasFunil` | `app-regras-funil` | inline | `src/app/paginas/funis/regras-funil.ts` |
| `InicioIndicadores` | `app-inicio-indicadores` | inline | `src/app/paginas/inicio/indicadores.ts` |
| `Inicio` | `app-inicio` | `./inicio.html` | `src/app/paginas/inicio/inicio.ts` |
| `InicioJornada` | `app-inicio-jornada` | `./jornada.html` | `src/app/paginas/inicio/jornada.ts` |
| `Aplicativos` | `app-aplicativos` | `./aplicativos.html` | `src/app/paginas/integracoes/aplicativos.ts` |
| `AssistenteAplicativo` | `app-assistente-aplicativo` | `./assistente-aplicativo.html` | `src/app/paginas/integracoes/assistente-aplicativo.ts` |
| `ComoValidarAssinatura` | `app-como-validar-assinatura` | inline | `src/app/paginas/integracoes/como-validar-assinatura.ts` |
| `BlocoCodigo` | `app-bloco-codigo` | inline | `src/app/paginas/integracoes/comum/bloco-codigo.ts` |
| `BotaoCopiar` | `app-botao-copiar` | inline | `src/app/paginas/integracoes/comum/botao-copiar.ts` |
| `LogotipoAplicativo` | `app-logotipo-aplicativo` | inline | `src/app/paginas/integracoes/comum/logotipo-aplicativo.ts` |
| `ValorUnico` | `app-valor-unico` | inline | `src/app/paginas/integracoes/comum/valor-unico.ts` |
| `Entregas` | `app-entregas` | `./entregas.html` | `src/app/paginas/integracoes/entregas.ts` |
| `FormularioSaida` | `app-formulario-saida` | `./formulario-saida.html` | `src/app/paginas/integracoes/formulario-saida.ts` |
| `Historico` | `app-historico` | inline | `src/app/paginas/integracoes/historico.ts` |
| `SecaoFalsa` | `app-secao-falsa` | inline | `src/app/paginas/integracoes/integracoes.spec.ts` |
| `SecaoSemAcao` | — | inline | `src/app/paginas/integracoes/integracoes.spec.ts` |
| `RaizDeTeste` | — | inline | `src/app/paginas/integracoes/integracoes.spec.ts` |
| `Integracoes` | `app-integracoes` | inline | `src/app/paginas/integracoes/integracoes.ts` |
| `LinhaDoMapaCampo` | `app-linha-do-mapa` | inline | `src/app/paginas/integracoes/linha-do-mapa.ts` |
| `EsperaDoLogin` | `app-espera-do-login` | inline | `src/app/paginas/integracoes/login/espera-do-login.ts` |
| `ModalSegredoEntrada` | `app-modal-segredo-entrada` | inline | `src/app/paginas/integracoes/modal-segredo-entrada.ts` |
| `PassoConexaoFacebook` | `app-passo-conexao-facebook` | `./passo-conexao-facebook.html` | `src/app/paginas/integracoes/passo-conexao-facebook.ts` |
| `PassoContaLogin` | `app-passo-conta-login` | `./passo-conta-login.html` | `src/app/paginas/integracoes/passo-conta-login.ts` |
| `PassoFormularioFacebook` | `app-passo-formulario-facebook` | inline | `src/app/paginas/integracoes/passo-formulario-facebook.ts` |
| `Recebimentos` | `app-recebimentos` | `./recebimentos.html` | `src/app/paginas/integracoes/recebimentos.ts` |
| `ResultadoUnico` | `app-resultado-unico` | inline | `src/app/paginas/integracoes/resultado-unico.ts` |
| `TabelaDeEventosPasso` | `app-tabela-de-eventos` | `./tabela-de-eventos.html` | `src/app/paginas/integracoes/tabela-de-eventos.ts` |
| `TrescPlusIntegracao` | `app-tresc-plus-integracao` | `./tresc-plus.html` | `src/app/paginas/integracoes/tresc-plus.ts` |
| `WebhooksSaida` | `app-webhooks-saida` | `./webhooks-saida.html` | `src/app/paginas/integracoes/webhooks-saida.ts` |
| `NaoEncontrada` | `app-nao-encontrada` | inline | `src/app/paginas/nao-encontrada/nao-encontrada.ts` |
| `BotaoProspectar` | `app-botao-prospectar` | inline | `src/app/paginas/prospeccao/botao-prospectar.ts` |
| `Pagina` | — | inline | `src/app/paginas/prospeccao/prospeccao.spec.ts` |
| `RetornoLogin` | `app-retorno-login` | inline | `src/app/paginas/retorno-login/retorno-login.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/abas/abas.spec.ts` |
| `Abas` | `app-abas` | inline | `src/app/ui/abas/abas.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/alternador/alternador.spec.ts` |
| `Alternador` | `app-alternador` | inline | `src/app/ui/alternador/alternador.ts` |
| `AlternadorTema` | `app-alternador-tema` | inline | `src/app/ui/alternador-tema/alternador-tema.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/area-texto/area-texto.spec.ts` |
| `AreaTexto` | `app-area-texto` | inline | `src/app/ui/area-texto/area-texto.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/avatar/avatar.spec.ts` |
| `Avatar` | `app-avatar` | inline | `src/app/ui/avatar/avatar.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/avisos/avisos.spec.ts` |
| `Avisos` | `app-avisos` | inline | `src/app/ui/avisos/avisos.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/barra-funil/barra-funil.spec.ts` |
| `BarraFunil` | `app-barra-funil` | inline | `src/app/ui/barra-funil/barra-funil.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/botao/botao.spec.ts` |
| `Botao` | `button[appBotao], a[appBotao]` | inline | `src/app/ui/botao/botao.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/botao-icone/botao-icone.spec.ts` |
| `BotaoIcone` | `button[appBotaoIcone], a[appBotaoIcone]` | inline | `src/app/ui/botao-icone/botao-icone.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/caixa-selecao/caixa-selecao.spec.ts` |
| `CaixaSelecao` | `app-caixa-selecao` | inline | `src/app/ui/caixa-selecao/caixa-selecao.ts` |
| `MolduraCampo` | `app-moldura-campo` | inline | `src/app/ui/campo/moldura-campo.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/campo-busca/campo-busca.spec.ts` |
| `CampoBusca` | `app-campo-busca` | inline | `src/app/ui/campo-busca/campo-busca.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/campo-data/campo-data.spec.ts` |
| `CampoData` | `app-campo-data` | inline | `src/app/ui/campo-data/campo-data.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/campo-senha/autopreenchimento.spec.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/campo-senha/campo-senha.spec.ts` |
| `CampoSenha` | `app-campo-senha` | inline | `src/app/ui/campo-senha/campo-senha.ts` |
| `ComFormulario` | — | inline | `src/app/ui/campo-texto/campo-texto.spec.ts` |
| `CampoTexto` | `app-campo-texto` | inline | `src/app/ui/campo-texto/campo-texto.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/cartao/cartao.spec.ts` |
| `Cartao` | `app-cartao` | inline | `src/app/ui/cartao/cartao.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/chip/chip.spec.ts` |
| `Chip` | `app-chip` | inline | `src/app/ui/chip/chip.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/deslizante/deslizante.spec.ts` |
| `Deslizante` | `app-deslizante` | inline | `src/app/ui/deslizante/deslizante.ts` |
| `Dica` | `app-dica` | inline | `src/app/ui/dica/dica.ts` |
| `EditorPassos` | `app-editor-passos` | inline | `src/app/ui/editor-passos/editor-passos.ts` |
| `ListaPassos` | `app-lista-passos` | `./lista-passos.html` | `src/app/ui/editor-passos/lista-passos.ts` |
| `Esqueleto` | `app-esqueleto` | inline | `src/app/ui/esqueleto/esqueleto.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/estado-vazio/estado-vazio.spec.ts` |
| `EstadoVazio` | `app-estado-vazio` | inline | `src/app/ui/estado-vazio/estado-vazio.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/filtro-suspenso/filtro-suspenso.spec.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/filtros-pilula/filtros-pilula.spec.ts` |
| `FiltrosPilula` | `app-filtros-pilula` | inline | `src/app/ui/filtros-pilula/filtros-pilula.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/grafico/grafico.spec.ts` |
| `Grafico` | `app-grafico` | inline | `src/app/ui/grafico/grafico.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/grupo-opcoes/grupo-opcoes.spec.ts` |
| `GrupoOpcoes` | `app-grupo-opcoes` | inline | `src/app/ui/grupo-opcoes/grupo-opcoes.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/indicador/indicador.spec.ts` |
| `Indicador` | `app-indicador` | inline | `src/app/ui/indicador/indicador.ts` |
| `Legenda` | `app-legenda` | inline | `src/app/ui/legenda/legenda.ts` |
| `Logo` | `app-logo` | inline | `src/app/ui/logo/logo.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/bolha-mensagem.spec.ts` |
| `BolhaMensagem` | `app-bolha-mensagem` | `./bolha-mensagem.html` | `src/app/ui/mensagens/bolha-mensagem.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/compositor.spec.ts` |
| `Compositor` | `app-compositor` | `./compositor.html` | `src/app/ui/mensagens/compositor.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/digitando.spec.ts` |
| `Digitando` | `app-digitando` | inline | `src/app/ui/mensagens/digitando.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/lista-mensagens.spec.ts` |
| `ListaMensagens` | `app-lista-mensagens` | `./lista-mensagens.html` | `src/app/ui/mensagens/lista-mensagens.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/player-audio.spec.ts` |
| `PlayerAudio` | `app-player-audio` | inline | `src/app/ui/mensagens/player-audio.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/previa-anexo.spec.ts` |
| `PreviaAnexo` | `app-previa-anexo` | `./previa-anexo.html` | `src/app/ui/mensagens/previa-anexo.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/separador-data.spec.ts` |
| `SeparadorData` | `app-separador-data` | inline | `src/app/ui/mensagens/separador-data.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/mensagens/status-entrega.spec.ts` |
| `StatusEntrega` | `app-status-entrega` | inline | `src/app/ui/mensagens/status-entrega.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/menu-acoes/menu-acoes.spec.ts` |
| `MenuAcoes` | `app-menu-acoes` | inline | `src/app/ui/menu-acoes/menu-acoes.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/modal/modal.spec.ts` |
| `Modal` | `app-modal` | inline | `src/app/ui/modal/modal.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/paginacao/paginacao.spec.ts` |
| `Paginacao` | `app-paginacao` | inline | `src/app/ui/paginacao/paginacao.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/painel-lateral/painel-lateral.spec.ts` |
| `PainelLateral` | `app-painel-lateral` | inline | `src/app/ui/painel-lateral/painel-lateral.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/pilha-avatares/pilha-avatares.spec.ts` |
| `PilhaAvatares` | `app-pilha-avatares` | inline | `src/app/ui/pilha-avatares/pilha-avatares.ts` |
| `PaginaFalsa` | — | inline | `src/app/ui/pilulas-rota/pilulas-rota.spec.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/pilulas-rota/pilulas-rota.spec.ts` |
| `PilulasRota` | `app-pilulas-rota` | inline | `src/app/ui/pilulas-rota/pilulas-rota.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/seletor/seletor.spec.ts` |
| `Seletor` | `app-seletor` | inline | `src/app/ui/seletor/seletor.ts` |
| `SeletorDiasSemana` | `app-seletor-dias-semana` | inline | `src/app/ui/seletor-janela-envio/seletor-dias-semana.ts` |
| `SeletorJanelaEnvio` | `app-seletor-janela-envio` | inline | `src/app/ui/seletor-janela-envio/seletor-janela-envio.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/selo/selo.spec.ts` |
| `Selo` | `app-selo` | inline | `src/app/ui/selo/selo.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/tabela/tabela.spec.ts` |
| `HospedeiroComSelecao` | — | inline | `src/app/ui/tabela/tabela.spec.ts` |
| `Tabela` | `app-tabela` | `./tabela.html` | `src/app/ui/tabela/tabela.ts` |
| `Hospedeiro` | — | inline | `src/app/ui/zona-soltar/zona-soltar.spec.ts` |
| `ZonaSoltar` | `app-zona-soltar` | inline | `src/app/ui/zona-soltar/zona-soltar.ts` |


### Rotas de navegacao

| Rota | Destino | Guardas |
| --- | --- | --- |
| `perfil` | `—` | — |
| `canais` | `—` | — |
| `canais` | `—` | — |
| `atendimento` | `—` | — |
| `perfil` | `—` | — |
| `canais` | `—` | — |
| `atendimento` | `—` | — |
| `canais` | `—` | — |
| `canais` | `—` | — |
| `entrar` | `./paginas/acesso/entrar` | apenasVisitante |
| `esqueci-senha` | `./paginas/acesso/esqueci-senha` | apenasVisitante |
| `redefinir-senha` | `./paginas/acesso/redefinir-senha` | — |
| `definir-senha` | `./paginas/acesso/definir-senha` | — |
| `retorno-login` | `./paginas/retorno-login/retorno-login` | — |
| `trocar-senha` | `./paginas/acesso/trocar-senha` | exigirSessaoParaTrocarSenha |
| `inicio` | `./paginas/inicio/inicio` | — |
| `:area` | `./paginas/funis/funis.routes` | — |
| `:funilId` | `—` | redirecionarFunilPorId |
| `atendimento` | `./paginas/atendimento/atendimento.routes` | — |
| `bi` | `./paginas/bi/bi.routes` | — |
| `chat` | `./paginas/chat/chat.routes` | — |
| `disparos` | `./paginas/disparos/disparos.routes` | — |
| `chatbot` | `./paginas/chatbot/chatbot.routes` | — |
| `prospeccao` | `redireciona para /chatbot/prospeccao` | — |
| `prospeccao/:id` | `redireciona para /chatbot/prospeccao/:id` | — |
| `automacoes` | `redireciona para /chatbot/automacoes` | — |
| `automacoes/nova` | `redireciona para /chatbot/automacoes/nova` | — |
| `automacoes/:id` | `redireciona para /chatbot/automacoes/:id` | — |
| `contatos` | `./paginas/contatos/contatos.routes` | — |
| `empresas` | `./paginas/contatos/contatos.routes` | — |
| `atividades` | `./paginas/atividades/atividades.routes` | — |
| `agenda` | `./paginas/agenda/agenda.routes` | — |
| `financeiro` | `redireciona para /bi/financeiro/contratos` | — |
| `financeiro/indicadores` | `redireciona para /bi/financeiro` | — |
| `financeiro/:secao` | `redireciona para /bi/financeiro/:secao` | — |
| `financeiro/:secao/:id` | `redireciona para /bi/financeiro/:secao/:id` | — |
| `configuracoes` | `—` | — |
| `integracoes` | `./paginas/integracoes/integracoes.routes` | — |
| `administracao/usuarios` | `redireciona para /configuracoes/usuarios` | — |
| `administracao/ia` | `redireciona para /configuracoes/duvidas` | — |
| `administracao` | `redireciona para /configuracoes/auditoria` | — |
| `administracao/:secao` | `redireciona para /configuracoes/:secao` | — |
| `sem-acesso` | `./layout/sem-acesso` | — |
| `**` | `./paginas/nao-encontrada/nao-encontrada` | — |
| `inicio` | `PaginaFalsa` | — |
| `atendimento` | `PaginaFalsa` | — |
| `lenta` | `PaginaFalsa` | () => esperar(ATRASO_PROGRESSO_MS * 3).then(() => true) |
| `**` | `PaginaFalsa` | — |
| `entrar` | `Pagina` | apenasVisitante |
| `trocar-senha` | `Pagina` | — |
| `inicio` | `Pagina` | — |
| `sem-acesso` | `Pagina` | — |
| `:area` | `Pagina` | — |
| `:funilId` | `—` | redirecionarFunilPorId |
| `configuracoes/usuarios` | `Pagina` | exigirPermissao((p) => p.gerenciarUsuarios) |
| `configuracoes/equipe` | `Pagina` | exigirPapel('C_LEVEL', 'LIDER') |
| `integracoes` | `Pagina` | — |
| `**` | `Pagina` | — |
| `**` | `PaginaDestino` | — |
| `:ligacaoId` | `./ligacao-aberta` | — |
| `:conversaId` | `./conversa` | — |
| `analises` | `./analise/historico-analises` | exigirPapel('ADMIN') |
| `indicadores` | `./indicadores/indicadores` | — |
| `indicadores/:id` | `./indicadores/indicadores` | — |
| `contratos` | `../financeiro/contratos` | exigirPermissao((_p, perfil) => podeVerFinanceiro(perfil.usuario)) |
| `contratos/novo` | `../financeiro/contrato-novo` | exigirPermissao((_p, perfil) => ehCarteiraDeCs(perfil.usuario)) |
| `contratos/:id` | `../financeiro/contrato-detalhe` | exigirPermissao((_p, perfil) => podeVerFinanceiro(perfil.usuario)) |
| `parcelas` | `../financeiro/parcelas` | exigirPermissao((_p, perfil) => podeVerFinanceiro(perfil.usuario)) |
| `:aba` | `../financeiro/regua` | — |
| `:painel` | `./bi` | — |
| `pessoa/:usuarioId` | `—` | abrirDiretaComPessoa |
| `negocio/:funilId/:negocioId` | `—` | abrirNegocio |
| `novo` | `./novo-fluxo` | — |
| `automacoes/nova` | `../automacoes/editor-automacao` | — |
| `automacoes/:id` | `../automacoes/editor-automacao` | — |
| `prospeccao/:id` | `../prospeccao/detalhe-prospeccao` | — |
| `prospeccao` | `../prospeccao/prospeccao` | — |
| `automacoes` | `../automacoes/automacoes` | — |
| `:id` | `./editor-fluxo` | — |
| `filas` | `./filas` | — |
| `horarios` | `./horarios` | — |
| `respostas` | `./respostas-rapidas` | — |
| `whatsapp/:id` | `./whatsapp/detalhe-whatsapp` | — |
| `whatsapp-oficial/novo` | `./whatsapp-oficial/canal-oficial` | — |
| `whatsapp-oficial/:id` | `./whatsapp-oficial/canal-oficial` | — |
| `site/novo` | `./site/canal-site` | — |
| `site/:id` | `./site/canal-site` | — |
| `email/novo` | `./email/canal-email` | — |
| `email/:id` | `./email/canal-email` | — |
| `meta/:id` | `./meta/canal-meta` | — |
| `agenda-google` | `redireciona para perfil` | — |
| `novo` | `./funis/novo-funil` | exigirPermissao((_p, perfil) => podeCriarFunil(perfil.usuario)) |
| `:id` | `./funis/configurar-funil` | — |
| `canais` | `./canais-sdr` | — |
| `persona` | `./persona-sdr` | — |
| `conhecimento` | `./conhecimento-sdr` | — |
| `criterios` | `./criterios-sdr` | — |
| `regras` | `./regras-sdr` | — |
| `follow-up` | `./follow-up-sdr` | — |
| `simulador` | `./simulador-sdr` | — |
| `importar` | `./importar/importar` | exigirPermissao(podeImportarContatos) |
| `:id` | `./detalhe-contato` | — |
| `:id` | `./detalhe-empresa` | — |
| `novo` | `./disparo-novo` | — |
| `:id/editar` | `./disparo-novo` | — |
| `:id` | `./detalhe-disparo` | — |
| `entrada` | `—` | redirecionar(() => '/integracoes/aplicativos') |
| `aplicativos` | `./aplicativos` | — |
| `historico` | `./historico` | — |
| `3c-plus` | `./tresc-plus` | — |
| `saida` | `./webhooks-saida` | — |


### Servicos injetaveis

| Classe | Arquivo |
| --- | --- |
| `AjudaApi` | `src/app/layout/ajuda/ajuda.api.ts` |
| `EstadoCasca` | `src/app/layout/estado-casca.ts` |
| `AjudaPainel` | `src/app/nucleo/ajuda-painel.ts` |
| `AvisosService` | `src/app/nucleo/avisos.service.ts` |
| `ConfirmacaoService` | `src/app/nucleo/confirmacao.service.ts` |
| `GravacaoApi` | `src/app/nucleo/ligacoes/gravacao.api.ts` |
| `LigacaoService` | `src/app/nucleo/ligacoes/ligacao.service.ts` |
| `LigacoesApi` | `src/app/nucleo/ligacoes/ligacoes.api.ts` |
| `NotificacoesService` | `src/app/nucleo/notificacoes.service.ts` |
| `PreloadDoQueAcessa` | `src/app/nucleo/preload.ts` |
| `AtualizacaoService` | `src/app/nucleo/pwa/atualizacao.service.ts` |
| `InstalacaoService` | `src/app/nucleo/pwa/instalacao.service.ts` |
| `PushApi` | `src/app/nucleo/pwa/push.api.ts` |
| `PushService` | `src/app/nucleo/pwa/push.service.ts` |
| `RedeService` | `src/app/nucleo/pwa/rede.service.ts` |
| `SaudeService` | `src/app/nucleo/saude.service.ts` |
| `SdrAtendimentoApi` | `src/app/nucleo/sdr/sdr.api.ts` |
| `SessaoService` | `src/app/nucleo/sessao/sessao.service.ts` |
| `SetoresService` | `src/app/nucleo/setores/setores.service.ts` |
| `TemaService` | `src/app/nucleo/tema.service.ts` |
| `TempoRealService` | `src/app/nucleo/tempo-real/tempo-real.service.ts` |
| `TituloPagina` | `src/app/nucleo/titulo-pagina.ts` |
| `TrescPlusApi` | `src/app/nucleo/tresc-plus/tresc-plus.api.ts` |
| `TrescPlusService` | `src/app/nucleo/tresc-plus/tresc-plus.service.ts` |
| `EstadoAcesso` | `src/app/paginas/acesso/estado-acesso.ts` |
| `AdministracaoApi` | `src/app/paginas/administracao/administracao.api.ts` |
| `DuvidasApi` | `src/app/paginas/administracao/duvidas/duvidas.api.ts` |
| `SaudeApi` | `src/app/paginas/administracao/saude/saude.api.ts` |
| `AgendaApi` | `src/app/paginas/agenda/agenda.api.ts` |
| `AgendaGoogleApi` | `src/app/paginas/agenda-google/agenda-google.api.ts` |
| `AgendaGoogleService` | `src/app/paginas/agenda-google/agenda-google.service.ts` |
| `AtendimentoApi` | `src/app/paginas/atendimento/atendimento.api.ts` |
| `EstadoAtendimento` | `src/app/paginas/atendimento/estado-atendimento.ts` |
| `AtividadesApi` | `src/app/paginas/atividades/atividades.api.ts` |
| `AutomacoesApi` | `src/app/paginas/automacoes/automacoes.api.ts` |
| `AnaliseApi` | `src/app/paginas/bi/analise/analise.api.ts` |
| `BiApi` | `src/app/paginas/bi/bi.api.ts` |
| `IndicadoresApi` | `src/app/paginas/bi/indicadores/indicadores.api.ts` |
| `ChatEstado` | `src/app/paginas/chat/chat-estado.ts` |
| `ChatApi` | `src/app/paginas/chat/chat.api.ts` |
| `ChatbotApi` | `src/app/paginas/chatbot/chatbot.api.ts` |
| `ContextoEditor` | `src/app/paginas/chatbot/contexto-editor.ts` |
| `AppsDeLoginApi` | `src/app/paginas/configuracoes/apps-de-login/apps-de-login.api.ts` |
| `AtendimentoConfigApi` | `src/app/paginas/configuracoes/atendimento/atendimento.api.ts` |
| `CanaisApi` | `src/app/paginas/configuracoes/canais/canais.api.ts` |
| `ConfiguracoesApi` | `src/app/paginas/configuracoes/configuracoes.api.ts` |
| `DoisFatoresApi` | `src/app/paginas/configuracoes/dois-fatores.api.ts` |
| `SdrConfigApi` | `src/app/paginas/configuracoes/sdr/sdr.api.ts` |
| `SetoresApi` | `src/app/paginas/configuracoes/setores.api.ts` |
| `ContatosApi` | `src/app/paginas/contatos/contatos.api.ts` |
| `ImportarApi` | `src/app/paginas/contatos/importar/importar.api.ts` |
| `AcoesCampanha` | `src/app/paginas/disparos/acoes-campanha.ts` |
| `DisparosApi` | `src/app/paginas/disparos/disparos.api.ts` |
| `FinanceiroApi` | `src/app/paginas/financeiro/financeiro.api.ts` |
| `EstadoQuadro` | `src/app/paginas/funis/estado-quadro.ts` |
| `FunisApi` | `src/app/paginas/funis/funis.api.ts` |
| `InicioBiApi` | `src/app/paginas/inicio/metricas-bi.ts` |
| `MetricasJornadaApi` | `src/app/paginas/inicio/metricas-jornada.ts` |
| `PessoasDoCrmApi` | `src/app/paginas/inicio/metricas-jornada.ts` |
| `AcaoDaSecao` | `src/app/paginas/integracoes/comum/acao-da-secao.ts` |
| `FacebookApi` | `src/app/paginas/integracoes/facebook.api.ts` |
| `IntegracoesApi` | `src/app/paginas/integracoes/integracoes.api.ts` |
| `ConexoesAplicativoApi` | `src/app/paginas/integracoes/login/conexoes-aplicativo.api.ts` |
| `LoginJanela` | `src/app/paginas/integracoes/login/login-janela.ts` |
| `ProspeccaoApi` | `src/app/paginas/prospeccao/prospeccao.api.ts` |
| `CamadaModal` | `src/app/ui/camada-modal.ts` |
| `ContainerOverlayNoDialogo` | `src/app/ui/overlay-no-dialogo.ts` |


### Diretivas e pipes

| Tipo | Classe | Seletor / nome |
| --- | --- | --- |
| Diretiva | `RolagemEsmaecida` | [appRolagemEsmaecida] |
| Diretiva | `CampoBase` | — |
| Diretiva | `CelulaTabela` | ng-template[appCelula] |


### Chamadas HTTP saindo deste projeto

| Metodo | URL | Arquivo |
| --- | --- | --- |
| `POST` | `/webhooks/brl-crm` | `src/app/paginas/integracoes/exemplos.ts` |
| `POST` | `/webhooks/brl-crm` | `src/app/paginas/integracoes/exemplos.ts` |


### Scripts disponiveis

| Comando | Executa |
| --- | --- |
| `npm run ng` | `ng` |
| `npm run start` | `ng serve` |
| `npm run build` | `ng build` |
| `npm run watch` | `ng build --watch --configuration development` |
| `npm run test` | `ng test` |
| `npm run docs` | `node tools/doc-updater/index.mjs` |


### Variaveis de ambiente usadas no codigo

- `CRM_WEBHOOK_SEGREDO`


### Dependencias de producao

| Pacote | Versao |
| --- | --- |
| `@angular/cdk` | ^22.2.3 |
| `@angular/common` | ^22.2.0 |
| `@angular/compiler` | ^22.2.0 |
| `@angular/core` | ^22.2.0 |
| `@angular/forms` | ^22.2.0 |
| `@angular/platform-browser` | ^22.2.0 |
| `@angular/router` | ^22.2.0 |
| `@angular/service-worker` | ^22.2.3 |
| `@lucide/angular` | ^1.60.0 |
| `echarts` | ^6.1.0 |
| `rxjs` | ~7.8.0 |
| `socket.io-client` | ^4.8.4 |
| `tslib` | ^2.3.0 |


<details><summary>Dependencias de desenvolvimento (7)</summary>

| Pacote | Versao |
| --- | --- |
| `@angular/build` | ^22.2.2 |
| `@angular/cli` | ^22.2.2 |
| `@angular/compiler-cli` | ^22.2.0 |
| `jsdom` | ^30.0.0 |
| `prettier` | ^3.8.1 |
| `typescript` | ~6.0.2 |
| `vitest` | ^5.0.0 |


</details>

<!-- doc-updater:fim -->

## Decisoes de arquitetura

<!-- Registre aqui trade-offs, padroes adotados e o que foi descartado. -->

- **Componentes standalone, sem NgModule**, com `ChangeDetectionStrategy.OnPush` e
  aplicação zoneless. Telas novas declaram as dependências em `imports`.
- **Signals para estado**; RxJS fica para o que é realmente fluxo (eventos do roteador,
  socket). `resource()` nas telas que só leem da API.
- **Builder `@angular/build:application`** (esbuild/Vite) e **Vitest** como runner.
- **Uma pasta por área** em `src/app/paginas/`, com `*.routes.ts`, `*.api.ts` e
  `*.tipos.ts` próprios; o que é compartilhado vai para `src/app/ui/` (design system) ou
  `src/app/nucleo/` (sessão, API, tempo real, navegação).
- **Fusões de navegação (13/12/2026).** Em vez de um item de menu por área, áreas
  afins passaram a compartilhar uma casca com comutador de páginas. Isso encurtou o
  menu e aproximou o que se usa junto (chatbot + prospecção + automações; BI +
  financeiro; configurações + administração). O custo é uma rota a mais de
  profundidade e os `redirectTo` das rotas antigas, que precisam ficar enquanto a API
  gravar os links velhos nas notificações. Alternativa descartada: esconder os itens
  do menu mantendo as rotas de primeiro nível — deixaria duas telas com o mesmo
  conteúdo e nenhuma pista de navegação entre elas.
- **Módulo com `foraDoMenu` (13/12/2026).** Em vez de tirar o módulo de
  `nucleo/modulos.ts` (o que derrubaria a guarda de acesso e a busca global), o módulo
  continua existindo com a rota nova e só não aparece no menu lateral.
- **Comutador de rotas em `ui/pilulas-rota` (13/12/2026).** Configurações, Chatbot e
  BI › Financeiro usam o mesmo componente: pílulas de rota numa linha que rola na
  horizontal, arrastável com o ponteiro (o clique que termina um arrasto não navega) e
  que traz a pílula ativa para a vista. Antes cada casca tinha a própria cópia do CSS e
  da rolagem.
- **Liquid glass (13/12/2026).** O vidro com distorção de fundo, que existia só no
  cartão da casca, virou mixin (`m.vidro`, `m.vidro-flutuante`, `m.vidro-controle`,
  `m.distorcao`) e dois filtros SVG declarados na casca: `#vidro-liquido` nas
  superfícies grandes e flutuantes e `#vidro-liquido-sutil` nos controles. Onde o
  navegador não aceita filtro SVG em `backdrop-filter`, fica o `blur()+saturate()` dos
  tokens `--vidro-blur*`. Selos e chips levam só o desfoque leve: aparecem às dezenas
  nas listas e o filtro SVG custaria caro.

Decisões que valem para os dois repositórios:

- **Repositórios separados**, sem monorepo e sem pacote compartilhado — o contrato com
  a `crmbrl-api` é só o HTTP.
- **Documentação versionada junto com o código**, em `docs/`, atualizada por
  [`tools/doc-updater`](../tools/doc-updater/README.md).
- **TypeScript 6** e **Prettier** nos dois lados.

Pendente de decisão — registrar aqui quando resolvido:

- Se o painel do chat na barra superior deve mostrar as mensagens (e deixar responder)
  ou continuar só como atalho para os canais com não lidas.
- Quando remover os `redirectTo` das rotas antigas (`/financeiro`, `/administracao`,
  `/prospeccao`, `/automacoes`): depende de a API parar de gravar esses links.
- Orçamento de CSS por componente: `casca.scss`, `agenda.scss`, `quadro.scss` e
  `importar.scss` seguem acima dos 6 kB configurados em `angular.json`.
