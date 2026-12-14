# Historico de mudancas — crmbrl

Registro gerado por `tools/doc-updater`. Cada entrada reune os commits novos,
os arquivos alterados e o impacto deles na arquitetura. Entradas mais recentes no topo.

<!-- doc-updater:historico — novas entradas entram aqui -->

## 2026-12-13 — sem commits novos

**O que foi feito:** Fusões de navegação: Chat da equipe na barra superior (painel suspenso + balão de não lidas), Prospecção com IA e Automações dentro do Chatbot, Financeiro dentro de BI › Financeiro, Administração dentro de Configurações; novo componente ui/pilulas-rota (comutador de rotas arrastável); liquid glass com distorção de fundo (filtros #vidro-liquido e #vidro-liquido-sutil) nas superfícies e controles

### Impacto na arquitetura

**Servicos**

- **+** `AjudaApi`
- **+** `EstadoCasca`
- **+** `AjudaPainel`
- **+** `AvisosService`
- **+** `ConfirmacaoService`
- **+** `GravacaoApi`
- **+** `LigacaoService`
- **+** `LigacoesApi`
- **+** `NotificacoesService`
- **+** `PreloadDoQueAcessa`
- **+** `AtualizacaoService`
- **+** `InstalacaoService`
- **+** `PushApi`
- **+** `PushService`
- **+** `RedeService`
- **+** `SaudeService`
- **+** `SdrAtendimentoApi`
- **+** `SessaoService`
- **+** `SetoresService`
- **+** `TemaService`
- **+** `TempoRealService`
- **+** `TituloPagina`
- **+** `TrescPlusApi`
- **+** `TrescPlusService`
- **+** `EstadoAcesso`
- **+** `AdministracaoApi`
- **+** `DuvidasApi`
- **+** `SaudeApi`
- **+** `AgendaApi`
- **+** `AgendaGoogleApi`
- **+** `AgendaGoogleService`
- **+** `AtendimentoApi`
- **+** `EstadoAtendimento`
- **+** `AtividadesApi`
- **+** `AutomacoesApi`
- **+** `AnaliseApi`
- **+** `BiApi`
- **+** `IndicadoresApi`
- **+** `ChatEstado`
- **+** `ChatApi`
- **+** `ChatbotApi`
- **+** `ContextoEditor`
- **+** `AppsDeLoginApi`
- **+** `AtendimentoConfigApi`
- **+** `CanaisApi`
- **+** `ConfiguracoesApi`
- **+** `DoisFatoresApi`
- **+** `SdrConfigApi`
- **+** `SetoresApi`
- **+** `ContatosApi`
- **+** `ImportarApi`
- **+** `AcoesCampanha`
- **+** `DisparosApi`
- **+** `FinanceiroApi`
- **+** `EstadoQuadro`
- **+** `FunisApi`
- **+** `InicioBiApi`
- **+** `MetricasJornadaApi`
- **+** `PessoasDoCrmApi`
- **+** `AcaoDaSecao`
- **+** `FacebookApi`
- **+** `IntegracoesApi`
- **+** `ConexoesAplicativoApi`
- **+** `LoginJanela`
- **+** `ProspeccaoApi`
- **+** `CamadaModal`
- **+** `ContainerOverlayNoDialogo`


**Componentes**

- **+** `PaginaFalsa`
- **+** `Ajuda`
- **+** `BarraSuperior`
- **+** `CascaAcesso`
- **+** `QuadroFalso`
- **+** `Casca`
- **+** `ChatTopo`
- **+** `FaixaPwa`
- **+** `IndicadorConexao`
- **+** `MenuConta`
- **+** `Hospedeiro`
- **+** `MenuLateral`
- **+** `NavegacaoInferior`
- **+** `Notificacoes`
- **+** `SemAcesso`
- **+** `AvisoRecebida`
- **+** `BarraLigacaoTresc`
- **+** `BotaoLigarTresc`
- **+** `PainelAgente`
- **+** `BotaoWhatsapp`
- **+** `Vazia`
- **+** `CartaoQualificacao`
- **+** `FaixaSdr`
- **+** `SeloIa`
- **+** `SeloTemperatura`
- **+** `Pagina`
- **+** `TelaFalsa`
- **+** `PaginaDestino`
- **+** `AvisoAcesso`
- **+** `DefinirSenha`
- **+** `Entrar`
- **+** `EsqueciSenha`
- **+** `MolduraAcesso`
- **+** `RedefinirSenha`
- **+** `RegrasSenha`
- **+** `SenhaPorLink`
- **+** `CascaFalsa`
- **+** `TrocarSenha`
- **+** `Auditoria`
- **+** `Duvidas`
- **+** `HistoricoDuvidas`
- **+** `TemasDuvidas`
- **+** `FiltroPeriodo`
- **+** `LogsTecnicos`
- **+** `Saude`
- **+** `Agenda`
- **+** `OpcoesMeet`
- **+** `AbasAtendimento`
- **+** `Atendimento`
- **+** `Conversa`
- **+** `CriarNegocio`
- **+** `EditarEtiquetas`
- **+** `HistoricoConversa`
- **+** `PaginaLigacoes`
- **+** `ListaConversas`
- **+** `PainelContato`
- **+** `PainelLigacao`
- **+** `SeletorTemplate`
- **+** `Atividades`
- **+** `DetalheAtividade`
- **+** `Anfitriao`
- **+** `ResultadoReuniaoModal`
- **+** `EditorAutomacao`
- **+** `AnaliseIa`
- **+** `HistoricoAnalises`
- **+** `Bi`
- **+** `EditorPainel`
- **+** `Indicadores`
- **+** `WidgetIndicador`
- **+** `PainelBi`
- **+** `AcoesMensagem`
- **+** `Canal`
- **+** `Chat`
- **+** `Composicao`
- **+** `HospedeiroAcoes`
- **+** `DetalhesCanal`
- **+** `ListaCanais`
- **+** `NovaDireta`
- **+** `Leitura`
- **+** `ArvorePassos`
- **+** `CascaChatbot`
- **+** `Chatbot`
- **+** `EditorFluxo`
- **+** `FormularioPasso`
- **+** `HistoricoFluxo`
- **+** `NovoFluxo`
- **+** `SimuladorFluxo`
- **+** `AppsDeLogin`
- **+** `AssistenteConfig`
- **+** `Filas`
- **+** `Horarios`
- **+** `RespostasRapidas`
- **+** `Canais`
- **+** `CabecalhoCanal`
- **+** `CanalEmail`
- **+** `CanalMeta`
- **+** `CampoCor`
- **+** `CanalSite`
- **+** `ConexaoWhatsapp`
- **+** `DetalheWhatsapp`
- **+** `NovoNumero`
- **+** `CanalOficial`
- **+** `LigacoesCanal`
- **+** `SemAcessoFalso`
- **+** `Configuracoes`
- **+** `DesligarUsuario`
- **+** `DisparosConfig`
- **+** `Distribuicao`
- **+** `FormularioUsuario`
- **+** `EditorDeAcessos`
- **+** `HorarioDeTrabalho`
- **+** `MeuPerfil`
- **+** `MinhaEquipe`
- **+** `Passagens`
- **+** `CartaoPush`
- **+** `TemplateFollowUpCanal`
- **+** `SenhaTemporaria`
- **+** `SetoresAcessos`
- **+** `SetoresConfig`
- **+** `Usuarios`
- **+** `AtividadesRelacionadas`
- **+** `BlocoLgpd`
- **+** `CampoEmpresa`
- **+** `CampoEtiquetas`
- **+** `HospedeiroEtiquetas`
- **+** `HospedeiroEmpresa`
- **+** `Detalhe`
- **+** `Contatos`
- **+** `Outra`
- **+** `DetalheContato`
- **+** `DetalheEmpresa`
- **+** `FormularioContato`
- **+** `FormularioEmpresa`
- **+** `ConferenciaFunis`
- **+** `Importar`
- **+** `LinhaDoTempo`
- **+** `ListaEmpresas`
- **+** `ListaPessoas`
- **+** `MeiosDeContato`
- **+** `NegociosRelacionados`
- **+** `NovaAtividade`
- **+** `Automacao`
- **+** `Conversas`
- **+** `DesignSystem`
- **+** `Exemplo`
- **+** `Formularios`
- **+** `Fundamentos`
- **+** `Listas`
- **+** `Retorno`
- **+** `Secao`
- **+** `BarraProgresso`
- **+** `EmBreve`
- **+** `ClientesEmRisco`
- **+** `ModalBase`
- **+** `ModalBaixa`
- **+** `ModalRenegociar`
- **+** `ModalParcela`
- **+** `RiscoChurnCartao`
- **+** `SugestaoContrato`
- **+** `ConfigurarEtapas`
- **+** `DetalheNegocio`
- **+** `DoisModais`
- **+** `MotivoPerda`
- **+** `NovoNegocio`
- **+** `QuadroFunil`
- **+** `RegrasFunil`
- **+** `InicioIndicadores`
- **+** `Inicio`
- **+** `InicioJornada`
- **+** `Aplicativos`
- **+** `AssistenteAplicativo`
- **+** `ComoValidarAssinatura`
- **+** `BlocoCodigo`
- **+** `BotaoCopiar`
- **+** `LogotipoAplicativo`
- **+** `ValorUnico`
- **+** `Entregas`
- **+** `FormularioSaida`
- **+** `Historico`
- **+** `SecaoFalsa`
- **+** `SecaoSemAcao`
- **+** `RaizDeTeste`
- **+** `Integracoes`
- **+** `LinhaDoMapaCampo`
- **+** `EsperaDoLogin`
- **+** `ModalSegredoEntrada`
- **+** `PassoConexaoFacebook`
- **+** `PassoContaLogin`
- **+** `PassoFormularioFacebook`
- **+** `Recebimentos`
- **+** `ResultadoUnico`
- **+** `TabelaDeEventosPasso`
- **+** `TrescPlusIntegracao`
- **+** `WebhooksSaida`
- **+** `NaoEncontrada`
- **+** `BotaoProspectar`
- **+** `RetornoLogin`
- **+** `Abas`
- **+** `Alternador`
- **+** `AlternadorTema`
- **+** `AreaTexto`
- **+** `Avatar`
- **+** `Avisos`
- **+** `BarraFunil`
- **+** `Botao`
- **+** `BotaoIcone`
- **+** `CaixaSelecao`
- **+** `MolduraCampo`
- **+** `CampoBusca`
- **+** `CampoData`
- **+** `CampoSenha`
- **+** `ComFormulario`
- **+** `CampoTexto`
- **+** `Cartao`
- **+** `Chip`
- **+** `Deslizante`
- **+** `Dica`
- **+** `EditorPassos`
- **+** `ListaPassos`
- **+** `Esqueleto`
- **+** `EstadoVazio`
- **+** `FiltrosPilula`
- **+** `Grafico`
- **+** `GrupoOpcoes`
- **+** `Indicador`
- **+** `Legenda`
- **+** `Logo`
- **+** `BolhaMensagem`
- **+** `Compositor`
- **+** `Digitando`
- **+** `ListaMensagens`
- **+** `PlayerAudio`
- **+** `PreviaAnexo`
- **+** `SeparadorData`
- **+** `StatusEntrega`
- **+** `MenuAcoes`
- **+** `Modal`
- **+** `Paginacao`
- **+** `PainelLateral`
- **+** `PilhaAvatares`
- **+** `PilulasRota`
- **+** `Seletor`
- **+** `SeletorDiasSemana`
- **+** `SeletorJanelaEnvio`
- **+** `Selo`
- **+** `HospedeiroComSelecao`
- **+** `Tabela`
- **+** `ZonaSoltar`


**Diretivas**

- **+** `RolagemEsmaecida`
- **+** `CampoBase`
- **+** `CelulaTabela`


**Rotas de tela**

- **+** `perfil -> —`
- **+** `canais -> —`
- **+** `atendimento -> —`
- **+** `entrar -> ./paginas/acesso/entrar`
- **+** `esqueci-senha -> ./paginas/acesso/esqueci-senha`
- **+** `redefinir-senha -> ./paginas/acesso/redefinir-senha`
- **+** `definir-senha -> ./paginas/acesso/definir-senha`
- **+** `retorno-login -> ./paginas/retorno-login/retorno-login`
- **+** `trocar-senha -> ./paginas/acesso/trocar-senha`
- **+** `inicio -> ./paginas/inicio/inicio`
- **+** `:area -> ./paginas/funis/funis.routes`
- **+** `:funilId -> —`
- **+** `atendimento -> ./paginas/atendimento/atendimento.routes`
- **+** `bi -> ./paginas/bi/bi.routes`
- **+** `chat -> ./paginas/chat/chat.routes`
- **+** `disparos -> ./paginas/disparos/disparos.routes`
- **+** `chatbot -> ./paginas/chatbot/chatbot.routes`
- **+** `prospeccao -> redireciona para /chatbot/prospeccao`
- **+** `prospeccao/:id -> redireciona para /chatbot/prospeccao/:id`
- **+** `automacoes -> redireciona para /chatbot/automacoes`
- **+** `automacoes/nova -> redireciona para /chatbot/automacoes/nova`
- **+** `automacoes/:id -> redireciona para /chatbot/automacoes/:id`
- **+** `contatos -> ./paginas/contatos/contatos.routes`
- **+** `empresas -> ./paginas/contatos/contatos.routes`
- **+** `atividades -> ./paginas/atividades/atividades.routes`
- **+** `agenda -> ./paginas/agenda/agenda.routes`
- **+** `financeiro -> redireciona para /bi/financeiro/contratos`
- **+** `financeiro/indicadores -> redireciona para /bi/financeiro`
- **+** `financeiro/:secao -> redireciona para /bi/financeiro/:secao`
- **+** `financeiro/:secao/:id -> redireciona para /bi/financeiro/:secao/:id`
- **+** `configuracoes -> —`
- **+** `integracoes -> ./paginas/integracoes/integracoes.routes`
- **+** `administracao/usuarios -> redireciona para /configuracoes/usuarios`
- **+** `administracao/ia -> redireciona para /configuracoes/duvidas`
- **+** `administracao -> redireciona para /configuracoes/auditoria`
- **+** `administracao/:secao -> redireciona para /configuracoes/:secao`
- **+** `sem-acesso -> ./layout/sem-acesso`
- **+** `** -> ./paginas/nao-encontrada/nao-encontrada`
- **+** `inicio -> PaginaFalsa`
- **+** `atendimento -> PaginaFalsa`
- **+** `lenta -> PaginaFalsa`
- **+** `** -> PaginaFalsa`
- **+** `entrar -> Pagina`
- **+** `trocar-senha -> Pagina`
- **+** `inicio -> Pagina`
- **+** `sem-acesso -> Pagina`
- **+** `:area -> Pagina`
- **+** `configuracoes/usuarios -> Pagina`
- **+** `configuracoes/equipe -> Pagina`
- **+** `integracoes -> Pagina`
- **+** `** -> Pagina`
- **+** `** -> PaginaDestino`
- **+** `:ligacaoId -> ./ligacao-aberta`
- **+** `:conversaId -> ./conversa`
- **+** `analises -> ./analise/historico-analises`
- **+** `indicadores -> ./indicadores/indicadores`
- **+** `indicadores/:id -> ./indicadores/indicadores`
- **+** `contratos -> ../financeiro/contratos`
- **+** `contratos/novo -> ../financeiro/contrato-novo`
- **+** `contratos/:id -> ../financeiro/contrato-detalhe`
- **+** `parcelas -> ../financeiro/parcelas`
- **+** `:aba -> ../financeiro/regua`
- **+** `:painel -> ./bi`
- **+** `pessoa/:usuarioId -> —`
- **+** `negocio/:funilId/:negocioId -> —`
- **+** `novo -> ./novo-fluxo`
- **+** `automacoes/nova -> ../automacoes/editor-automacao`
- **+** `automacoes/:id -> ../automacoes/editor-automacao`
- **+** `prospeccao/:id -> ../prospeccao/detalhe-prospeccao`
- **+** `prospeccao -> ../prospeccao/prospeccao`
- **+** `automacoes -> ../automacoes/automacoes`
- **+** `:id -> ./editor-fluxo`
- **+** `filas -> ./filas`
- **+** `horarios -> ./horarios`
- **+** `respostas -> ./respostas-rapidas`
- **+** `whatsapp/:id -> ./whatsapp/detalhe-whatsapp`
- **+** `whatsapp-oficial/novo -> ./whatsapp-oficial/canal-oficial`
- **+** `whatsapp-oficial/:id -> ./whatsapp-oficial/canal-oficial`
- **+** `site/novo -> ./site/canal-site`
- **+** `site/:id -> ./site/canal-site`
- **+** `email/novo -> ./email/canal-email`
- **+** `email/:id -> ./email/canal-email`
- **+** `meta/:id -> ./meta/canal-meta`
- **+** `agenda-google -> redireciona para perfil`
- **+** `novo -> ./funis/novo-funil`
- **+** `:id -> ./funis/configurar-funil`
- **+** `canais -> ./canais-sdr`
- **+** `persona -> ./persona-sdr`
- **+** `conhecimento -> ./conhecimento-sdr`
- **+** `criterios -> ./criterios-sdr`
- **+** `regras -> ./regras-sdr`
- **+** `follow-up -> ./follow-up-sdr`
- **+** `simulador -> ./simulador-sdr`
- **+** `importar -> ./importar/importar`
- **+** `:id -> ./detalhe-contato`
- **+** `:id -> ./detalhe-empresa`
- **+** `novo -> ./disparo-novo`
- **+** `:id/editar -> ./disparo-novo`
- **+** `:id -> ./detalhe-disparo`
- **+** `entrada -> —`
- **+** `aplicativos -> ./aplicativos`
- **+** `historico -> ./historico`
- **+** `3c-plus -> ./tresc-plus`
- **+** `saida -> ./webhooks-saida`


**Testes**

- **+** `src/app/app.routes.spec.ts`
- **+** `src/app/layout/ajuda/ajuda.api.spec.ts`
- **+** `src/app/layout/ajuda/ajuda.spec.ts`
- **+** `src/app/layout/ajuda/markdown.spec.ts`
- **+** `src/app/layout/ajuda/numero-chamado.spec.ts`
- **+** `src/app/layout/barra-superior.spec.ts`
- **+** `src/app/layout/casca.spec.ts`
- **+** `src/app/layout/chat-topo.spec.ts`
- **+** `src/app/layout/confirmacao.spec.ts`
- **+** `src/app/layout/estado-casca.spec.ts`
- **+** `src/app/layout/faixa-pwa.spec.ts`
- **+** `src/app/layout/indicador-conexao.spec.ts`
- **+** `src/app/layout/ligacao/aviso-toque.spec.ts`
- **+** `src/app/layout/ligacao/barra-ligacao.spec.ts`
- **+** `src/app/layout/ligacao/botao-ligar.spec.ts`
- **+** `src/app/layout/menu-conta.spec.ts`
- **+** `src/app/layout/menu-lateral.spec.ts`
- **+** `src/app/layout/navegacao-inferior.spec.ts`
- **+** `src/app/layout/notificacoes.spec.ts`
- **+** `src/app/layout/tresc-plus/aviso-recebida.spec.ts`
- **+** `src/app/layout/tresc-plus/barra-ligacao-tresc.spec.ts`
- **+** `src/app/layout/tresc-plus/botao-ligar-tresc.spec.ts`
- **+** `src/app/layout/tresc-plus/modal-qualificacao.spec.ts`
- **+** `src/app/layout/tresc-plus/painel-agente.spec.ts`
- **+** `src/app/layout/whatsapp/botao-whatsapp.spec.ts`
- **+** `src/app/layout/whatsapp/nova-conversa-whatsapp.spec.ts`
- **+** `src/app/nucleo/api/api.spec.ts`
- **+** `src/app/nucleo/api/erro-api.spec.ts`
- **+** `src/app/nucleo/api/interceptor-erros.spec.ts`
- **+** `src/app/nucleo/atalhos/atalhos.spec.ts`
- **+** `src/app/nucleo/avisos.service.spec.ts`
- **+** `src/app/nucleo/copiar.spec.ts`
- **+** `src/app/nucleo/formatos.spec.ts`
- **+** `src/app/nucleo/ligacoes/audio-pcm.spec.ts`
- **+** `src/app/nucleo/ligacoes/gravador.spec.ts`
- **+** `src/app/nucleo/ligacoes/ligacao.service.spec.ts`
- **+** `src/app/nucleo/ligacoes/ligacoes.textos.spec.ts`
- **+** `src/app/nucleo/ligacoes/sessao-audio-pcm.spec.ts`
- **+** `src/app/nucleo/ligacoes/sessao-webrtc.spec.ts`
- **+** `src/app/nucleo/ligacoes/toque.spec.ts`
- **+** `src/app/nucleo/local/api-local.spec.ts`
- **+** `src/app/nucleo/navegacao.spec.ts`
- **+** `src/app/nucleo/notificacoes.service.spec.ts`
- **+** `src/app/nucleo/papeis.spec.ts`
- **+** `src/app/nucleo/preload.spec.ts`
- **+** `src/app/nucleo/pwa/pwa.spec.ts`
- **+** `src/app/nucleo/recarga.spec.ts`
- **+** `src/app/nucleo/saude.service.spec.ts`
- **+** `src/app/nucleo/sdr/cartao-qualificacao.spec.ts`
- **+** `src/app/nucleo/sdr/sdr-componentes.spec.ts`
- **+** `src/app/nucleo/sdr/sdr.api.spec.ts`
- **+** `src/app/nucleo/sdr/sdr.apresentacao.spec.ts`
- **+** `src/app/nucleo/sessao/guardas.spec.ts`
- **+** `src/app/nucleo/sessao/perfil.spec.ts`
- **+** `src/app/nucleo/sessao/sessao.service.spec.ts`
- **+** `src/app/nucleo/setores/setores.service.spec.ts`
- **+** `src/app/nucleo/tema.service.spec.ts`
- **+** `src/app/nucleo/tempo-real/tempo-real.service.spec.ts`
- **+** `src/app/nucleo/tresc-plus/tresc-plus.service.spec.ts`
- **+** `src/app/paginas/acesso/entrar.spec.ts`
- **+** `src/app/paginas/acesso/esqueci-senha.spec.ts`
- **+** `src/app/paginas/acesso/senha-por-link.spec.ts`
- **+** `src/app/paginas/acesso/senha.spec.ts`
- **+** `src/app/paginas/acesso/trocar-senha.spec.ts`
- **+** `src/app/paginas/administracao/administracao.spec.ts`
- **+** `src/app/paginas/administracao/auditoria.spec.ts`
- **+** `src/app/paginas/administracao/duvidas/duvidas.spec.ts`
- **+** `src/app/paginas/administracao/logs-tecnicos.spec.ts`
- **+** `src/app/paginas/administracao/saude/saude.spec.ts`
- **+** `src/app/paginas/agenda/agenda-calculo.spec.ts`
- **+** `src/app/paginas/agenda/agenda.spec.ts`
- **+** `src/app/paginas/agenda/conflitos.spec.ts`
- **+** `src/app/paginas/agenda-google/agenda-google.tipos.spec.ts`
- **+** `src/app/paginas/agenda-google/bloco-meet.spec.ts`
- **+** `src/app/paginas/agenda-google/cartao-agenda-google.spec.ts`
- **+** `src/app/paginas/agenda-google/conexoes-google.spec.ts`
- **+** `src/app/paginas/agenda-google/opcoes-meet.spec.ts`
- **+** `src/app/paginas/atendimento/apresentacao.spec.ts`
- **+** `src/app/paginas/atendimento/atendimento.spec.ts`
- **+** `src/app/paginas/atendimento/conversa.spec.ts`
- **+** `src/app/paginas/atendimento/estado-atendimento.spec.ts`
- **+** `src/app/paginas/atendimento/ligacao-aberta.spec.ts`
- **+** `src/app/paginas/atendimento/ligacoes/historico.logica.spec.ts`
- **+** `src/app/paginas/atendimento/ligacoes/nova-ligacao.spec.ts`
- **+** `src/app/paginas/atendimento/ligacoes/pagina-ligacoes.spec.ts`
- **+** `src/app/paginas/atendimento/lista-conversas.spec.ts`
- **+** `src/app/paginas/atendimento/novo-atendimento.spec.ts`
- **+** `src/app/paginas/atendimento/painel-ligacao/painel-ligacao.logica.spec.ts`
- **+** `src/app/paginas/atendimento/painel-ligacao/painel-ligacao.spec.ts`
- **+** `src/app/paginas/atendimento/seletor-template.spec.ts`
- **+** `src/app/paginas/atendimento/templates.spec.ts`
- **+** `src/app/paginas/atividades/atividades.spec.ts`
- **+** `src/app/paginas/atividades/interpretar-titulo.spec.ts`
- **+** `src/app/paginas/atividades/resultado-reuniao.spec.ts`
- **+** `src/app/paginas/automacoes/automacoes.api.spec.ts`
- **+** `src/app/paginas/automacoes/automacoes.spec.ts`
- **+** `src/app/paginas/automacoes/conversao.spec.ts`
- **+** `src/app/paginas/automacoes/passos-automacao.spec.ts`
- **+** `src/app/paginas/bi/analise/analise-modal.spec.ts`
- **+** `src/app/paginas/bi/analise/analise.api.spec.ts`
- **+** `src/app/paginas/bi/analise/analise.sse.spec.ts`
- **+** `src/app/paginas/bi/analise/historico-analises.spec.ts`
- **+** `src/app/paginas/bi/analise/periodo.spec.ts`
- **+** `src/app/paginas/bi/analise/resultado-analise.spec.ts`
- **+** `src/app/paginas/bi/bi.formatos.spec.ts`
- **+** `src/app/paginas/bi/bi.graficos.spec.ts`
- **+** `src/app/paginas/bi/bi.spec.ts`
- **+** `src/app/paginas/bi/indicadores/compartilhar-painel.spec.ts`
- **+** `src/app/paginas/bi/indicadores/editor-painel.spec.ts`
- **+** `src/app/paginas/bi/indicadores/indicadores.formatos.spec.ts`
- **+** `src/app/paginas/bi/indicadores/indicadores.spec.ts`
- **+** `src/app/paginas/bi/indicadores/widget-indicador.spec.ts`
- **+** `src/app/paginas/chat/canal.spec.ts`
- **+** `src/app/paginas/chat/chat.spec.ts`
- **+** `src/app/paginas/chat/chat.tipos.spec.ts`
- **+** `src/app/paginas/chat/composicao.spec.ts`
- **+** `src/app/paginas/chat/detalhes-canal.spec.ts`
- **+** `src/app/paginas/chat/lista-canais.spec.ts`
- **+** `src/app/paginas/chat/novo-grupo.spec.ts`
- **+** `src/app/paginas/chatbot/arvore-passos.spec.ts`
- **+** `src/app/paginas/chatbot/chatbot.spec.ts`
- **+** `src/app/paginas/chatbot/contexto-editor.spec.ts`
- **+** `src/app/paginas/chatbot/definicao.spec.ts`
- **+** `src/app/paginas/configuracoes/apps-de-login/apps-de-login.spec.ts`
- **+** `src/app/paginas/configuracoes/assistente-config.spec.ts`
- **+** `src/app/paginas/configuracoes/atendimento/apresentacao.spec.ts`
- **+** `src/app/paginas/configuracoes/atendimento/filas.spec.ts`
- **+** `src/app/paginas/configuracoes/atendimento/horarios.spec.ts`
- **+** `src/app/paginas/configuracoes/atendimento/respostas-rapidas.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/apresentacao.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/canais.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/email/canal-email.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/meta/canal-meta.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/site/canal-site.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/whatsapp/detalhe-whatsapp.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/whatsapp-oficial/canal-oficial.spec.ts`
- **+** `src/app/paginas/configuracoes/canais/whatsapp-oficial/ligacoes-canal.spec.ts`
- **+** `src/app/paginas/configuracoes/cartao-dois-fatores.spec.ts`
- **+** `src/app/paginas/configuracoes/conectar-3c.spec.ts`
- **+** `src/app/paginas/configuracoes/configuracoes.spec.ts`
- **+** `src/app/paginas/configuracoes/desligar-usuario.spec.ts`
- **+** `src/app/paginas/configuracoes/disparos-config.spec.ts`
- **+** `src/app/paginas/configuracoes/distribuicao.spec.ts`
- **+** `src/app/paginas/configuracoes/formulario-usuario.spec.ts`
- **+** `src/app/paginas/configuracoes/funis/configurar-funil.spec.ts`
- **+** `src/app/paginas/configuracoes/funis/editor-de-acessos.spec.ts`
- **+** `src/app/paginas/configuracoes/funis/funis-config.spec.ts`
- **+** `src/app/paginas/configuracoes/funis/novo-funil.spec.ts`
- **+** `src/app/paginas/configuracoes/hierarquia.spec.ts`
- **+** `src/app/paginas/configuracoes/horario-de-trabalho.spec.ts`
- **+** `src/app/paginas/configuracoes/meu-perfil.spec.ts`
- **+** `src/app/paginas/configuracoes/minha-equipe.spec.ts`
- **+** `src/app/paginas/configuracoes/passagens.spec.ts`
- **+** `src/app/paginas/configuracoes/preferencias-push.spec.ts`
- **+** `src/app/paginas/configuracoes/reativar-usuario.spec.ts`
- **+** `src/app/paginas/configuracoes/rodizio.spec.ts`
- **+** `src/app/paginas/configuracoes/sdr/follow-up.spec.ts`
- **+** `src/app/paginas/configuracoes/sdr/importar-pacote-sdr.spec.ts`
- **+** `src/app/paginas/configuracoes/sdr/regras-prospeccao.spec.ts`
- **+** `src/app/paginas/configuracoes/sdr/sdr.spec.ts`
- **+** `src/app/paginas/configuracoes/senha-temporaria.spec.ts`
- **+** `src/app/paginas/configuracoes/setores-acessos.spec.ts`
- **+** `src/app/paginas/configuracoes/setores-formulario.spec.ts`
- **+** `src/app/paginas/configuracoes/setores.spec.ts`
- **+** `src/app/paginas/configuracoes/usuarios.spec.ts`
- **+** `src/app/paginas/contatos/campos.spec.ts`
- **+** `src/app/paginas/contatos/contatos.spec.ts`
- **+** `src/app/paginas/contatos/contatos.tipos.spec.ts`
- **+** `src/app/paginas/contatos/detalhe-contato.spec.ts`
- **+** `src/app/paginas/contatos/detalhe-empresa.spec.ts`
- **+** `src/app/paginas/contatos/formulario-contato.spec.ts`
- **+** `src/app/paginas/contatos/importar/conferencia-funis.spec.ts`
- **+** `src/app/paginas/contatos/importar/importar.spec.ts`
- **+** `src/app/paginas/contatos/importar/importar.tipos.spec.ts`
- **+** `src/app/paginas/contatos/linha-do-tempo.spec.ts`
- **+** `src/app/paginas/contatos/negocios-relacionados.spec.ts`
- **+** `src/app/paginas/design-system/design-system.spec.ts`
- **+** `src/app/paginas/design-system/fundamentos.spec.ts`
- **+** `src/app/paginas/disparos/assistente.spec.ts`
- **+** `src/app/paginas/disparos/conversao.spec.ts`
- **+** `src/app/paginas/disparos/detalhe-disparo.spec.ts`
- **+** `src/app/paginas/disparos/disparo-novo.spec.ts`
- **+** `src/app/paginas/disparos/disparos.spec.ts`
- **+** `src/app/paginas/disparos/disparos.tipos.spec.ts`
- **+** `src/app/paginas/em-breve/em-breve.spec.ts`
- **+** `src/app/paginas/financeiro/financeiro.spec.ts`
- **+** `src/app/paginas/funis/barra-acoes-massa.spec.ts`
- **+** `src/app/paginas/funis/cartao-negocio.spec.ts`
- **+** `src/app/paginas/funis/cliente-negocio.spec.ts`
- **+** `src/app/paginas/funis/configurar-etapas.spec.ts`
- **+** `src/app/paginas/funis/detalhe-negocio.spec.ts`
- **+** `src/app/paginas/funis/escolher-responsavel.spec.ts`
- **+** `src/app/paginas/funis/estado-quadro.spec.ts`
- **+** `src/app/paginas/funis/linha-do-tempo-negocio.spec.ts`
- **+** `src/app/paginas/funis/modal-discador.spec.ts`
- **+** `src/app/paginas/funis/motivo-perda.spec.ts`
- **+** `src/app/paginas/funis/nivel-funil.spec.ts`
- **+** `src/app/paginas/funis/novo-negocio.spec.ts`
- **+** `src/app/paginas/funis/primeiro-atendimento.spec.ts`
- **+** `src/app/paginas/funis/quadro.spec.ts`
- **+** `src/app/paginas/funis/regras-funil.spec.ts`
- **+** `src/app/paginas/funis/regras-funis.spec.ts`
- **+** `src/app/paginas/inicio/dados-exemplo.spec.ts`
- **+** `src/app/paginas/inicio/indicadores.spec.ts`
- **+** `src/app/paginas/inicio/inicio.spec.ts`
- **+** `src/app/paginas/inicio/metricas-jornada.spec.ts`
- **+** `src/app/paginas/inicio/status-sistema.spec.ts`
- **+** `src/app/paginas/integracoes/aplicativos.spec.ts`
- **+** `src/app/paginas/integracoes/assistente-aplicativo-login.spec.ts`
- **+** `src/app/paginas/integracoes/assistente-aplicativo.spec.ts`
- **+** `src/app/paginas/integracoes/entregas.spec.ts`
- **+** `src/app/paginas/integracoes/eventos.tipos.spec.ts`
- **+** `src/app/paginas/integracoes/facebook.tipos.spec.ts`
- **+** `src/app/paginas/integracoes/formulario-saida.spec.ts`
- **+** `src/app/paginas/integracoes/historico.spec.ts`
- **+** `src/app/paginas/integracoes/integracoes-do-funil.spec.ts`
- **+** `src/app/paginas/integracoes/integracoes.spec.ts`
- **+** `src/app/paginas/integracoes/login/login-janela.spec.ts`
- **+** `src/app/paginas/integracoes/passo-conexao-facebook.spec.ts`
- **+** `src/app/paginas/integracoes/passo-conta-login.spec.ts`
- **+** `src/app/paginas/integracoes/recebimentos.spec.ts`
- **+** `src/app/paginas/integracoes/tabela-de-eventos.spec.ts`
- **+** `src/app/paginas/integracoes/tipos.spec.ts`
- **+** `src/app/paginas/integracoes/tresc-plus.spec.ts`
- **+** `src/app/paginas/integracoes/webhooks-saida.spec.ts`
- **+** `src/app/paginas/nao-encontrada/nao-encontrada.spec.ts`
- **+** `src/app/paginas/prospeccao/janela-prospeccao.spec.ts`
- **+** `src/app/paginas/prospeccao/prospeccao.spec.ts`
- **+** `src/app/paginas/prospeccao/prospeccao.tipos.spec.ts`
- **+** `src/app/paginas/retorno-login/retorno-login.spec.ts`
- **+** `src/app/ui/abas/abas.spec.ts`
- **+** `src/app/ui/alternador/alternador.spec.ts`
- **+** `src/app/ui/alternador-tema/alternador-tema.spec.ts`
- **+** `src/app/ui/area-texto/area-texto.spec.ts`
- **+** `src/app/ui/avatar/avatar.spec.ts`
- **+** `src/app/ui/avisos/avisos.spec.ts`
- **+** `src/app/ui/barra-funil/barra-funil.spec.ts`
- **+** `src/app/ui/botao/botao.spec.ts`
- **+** `src/app/ui/botao-icone/botao-icone.spec.ts`
- **+** `src/app/ui/caixa-selecao/caixa-selecao.spec.ts`
- **+** `src/app/ui/campo/mensagens-erro.spec.ts`
- **+** `src/app/ui/campo-busca/campo-busca.spec.ts`
- **+** `src/app/ui/campo-data/campo-data.spec.ts`
- **+** `src/app/ui/campo-senha/autopreenchimento.spec.ts`
- **+** `src/app/ui/campo-senha/campo-senha.spec.ts`
- **+** `src/app/ui/campo-texto/campo-texto.spec.ts`
- **+** `src/app/ui/cartao/cartao.spec.ts`
- **+** `src/app/ui/chip/chip.spec.ts`
- **+** `src/app/ui/construtor-segmento/construtor-segmento.spec.ts`
- **+** `src/app/ui/deslizante/deslizante.spec.ts`
- **+** `src/app/ui/dica/dica.spec.ts`
- **+** `src/app/ui/editor-modelo/editor-modelo.spec.ts`
- **+** `src/app/ui/editor-passos/editor-passos.spec.ts`
- **+** `src/app/ui/editor-passos/passos.spec.ts`
- **+** `src/app/ui/esqueleto/esqueleto.spec.ts`
- **+** `src/app/ui/estado-vazio/estado-vazio.spec.ts`
- **+** `src/app/ui/filtro-suspenso/filtro-suspenso.spec.ts`
- **+** `src/app/ui/filtros-pilula/filtros-pilula.spec.ts`
- **+** `src/app/ui/grafico/grafico.spec.ts`
- **+** `src/app/ui/grupo-opcoes/grupo-opcoes.spec.ts`
- **+** `src/app/ui/indicador/indicador.spec.ts`
- **+** `src/app/ui/legenda/legenda.spec.ts`
- **+** `src/app/ui/logo/logo.spec.ts`
- **+** `src/app/ui/mensagens/bolha-mensagem.spec.ts`
- **+** `src/app/ui/mensagens/compositor.spec.ts`
- **+** `src/app/ui/mensagens/digitando.spec.ts`
- **+** `src/app/ui/mensagens/estrategia-altura-variavel.spec.ts`
- **+** `src/app/ui/mensagens/gravador-audio.spec.ts`
- **+** `src/app/ui/mensagens/lista-mensagens.spec.ts`
- **+** `src/app/ui/mensagens/mensagens.spec.ts`
- **+** `src/app/ui/mensagens/player-audio.spec.ts`
- **+** `src/app/ui/mensagens/previa-anexo.spec.ts`
- **+** `src/app/ui/mensagens/separador-data.spec.ts`
- **+** `src/app/ui/mensagens/status-entrega.spec.ts`
- **+** `src/app/ui/menu-acoes/menu-acoes.spec.ts`
- **+** `src/app/ui/modal/modal.spec.ts`
- **+** `src/app/ui/paginacao/paginacao.spec.ts`
- **+** `src/app/ui/painel-lateral/painel-lateral.spec.ts`
- **+** `src/app/ui/pilha-avatares/pilha-avatares.spec.ts`
- **+** `src/app/ui/pilulas-rota/pilulas-rota.spec.ts`
- **+** `src/app/ui/seletor/seletor.spec.ts`
- **+** `src/app/ui/seletor-agenda/seletor-agenda.spec.ts`
- **+** `src/app/ui/seletor-janela-envio/seletor-janela-envio.spec.ts`
- **+** `src/app/ui/selo/selo.spec.ts`
- **+** `src/app/ui/tabela/tabela.spec.ts`
- **+** `src/app/ui/tipos.spec.ts`
- **+** `src/app/ui/zona-soltar/zona-soltar.spec.ts`


**Variaveis de ambiente**

- **+** `CRM_WEBHOOK_SEGREDO`


**Dependencias**

- **+** `@angular/cdk ^22.2.3`
- **+** `@angular/service-worker ^22.2.3`
- **+** `@lucide/angular ^1.60.0`
- **+** `echarts ^6.1.0`
- **+** `socket.io-client ^4.8.4`


### Metricas

| Metrica | Antes | Agora | Delta |
| --- | --- | --- | --- |
| Arquivos | 20 | 1244 | +1224 |
| Linhas | 422 | 248357 | +247935 |


---


## 2026-10-20 — sem commits novos

**O que foi feito:** Script 'docs' adicionado ao package.json para rodar a atualizacao da documentacao.

### Impacto na arquitetura

**Scripts npm**

- **+** `docs node tools/doc-updater/index.mjs`


### Metricas

| Metrica | Antes | Agora | Delta |
| --- | --- | --- | --- |
| Arquivos | 20 | 20 | 0 |
| Linhas | 422 | 422 | 0 |


---

## 2026-10-20 — sem commits novos

**O que foi feito:** Ferramenta de documentacao e comando /atualizar-docs movidos para dentro do repositorio (tools/doc-updater e .claude/commands).

### Impacto na arquitetura

Nenhuma mudanca estrutural detectada desde a ultima atualizacao.

### Metricas

| Metrica | Antes | Agora | Delta |
| --- | --- | --- | --- |
| Arquivos | 20 | 20 | 0 |
| Linhas | 422 | 422 | 0 |


---

## 2026-10-20 — crmbrl (2 commits)

**O que foi feito:** Documentacao inicial: scaffolds do front-end Angular 22 e da API NestJS 12.

### Commits

| Commit | Data | Autor | Mensagem |
| --- | --- | --- | --- |
| `e5e8dc8` | 2026-10-20 | luis | update-create |
| `df847dc` | 2026-10-20 | luis | create |


### Impacto na arquitetura

Primeira execucao da ferramenta: inventario inicial registrado.

### Metricas

| Metrica | Antes | Agora | Delta |
| --- | --- | --- | --- |
| Arquivos | 0 | 20 | +20 |
| Linhas | 0 | 422 | +422 |


---

