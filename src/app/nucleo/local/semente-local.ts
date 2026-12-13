import { type Documento, avulso, definirAvulso, definirColecao } from './armazem-local';

const MARCA_SEMENTE = 'semente.versao';
const VERSAO_SEMENTE = 4;

function dias(quantidade: number): string {
  return new Date(Date.now() + quantidade * 86_400_000).toISOString();
}

function minutos(quantidade: number): string {
  return new Date(Date.now() + quantidade * 60_000).toISOString();
}

const USUARIOS: readonly Documento[] = [
  {
    id: 'u-ana',
    nome: 'Ana Ribeiro',
    email: 'ana@brl.com.br',
    papel: 'ADMIN',
    rotuloPapel: 'Admin',
    area: null,
    nomeSetor: null,
    nivel: 'ADMINISTRADOR',
    situacao: 'ATIVO',
    ativo: true,
    lider: null,
    avatarUrl: null,
    telefone: '5511987650001',
    ultimoAcessoEm: minutos(-12),
    noRodizio: false,
  },
  {
    id: 'u-marcos',
    nome: 'Marcos Andrade',
    email: 'marcos@brl.com.br',
    papel: 'C_LEVEL',
    rotuloPapel: 'C-level',
    area: null,
    nomeSetor: null,
    nivel: 'DIRETORIA',
    situacao: 'ATIVO',
    ativo: true,
    lider: null,
    avatarUrl: null,
    telefone: '5511987650002',
    ultimoAcessoEm: minutos(-240),
    noRodizio: false,
  },
  {
    id: 'u-carla',
    nome: 'Carla Nogueira',
    email: 'carla@brl.com.br',
    papel: 'LIDER',
    rotuloPapel: 'Líder Comercial',
    area: 'COMERCIAL',
    nomeSetor: 'Comercial',
    nivel: 'LIDER',
    situacao: 'ATIVO',
    ativo: true,
    lider: null,
    avatarUrl: null,
    telefone: '5511987650003',
    ultimoAcessoEm: minutos(-35),
    noRodizio: true,
  },
  {
    id: 'u-joao',
    nome: 'João Batista',
    email: 'joao@brl.com.br',
    papel: 'MEMBRO',
    rotuloPapel: 'Membro Comercial',
    area: 'COMERCIAL',
    nomeSetor: 'Comercial',
    nivel: 'MEMBRO',
    situacao: 'ATIVO',
    ativo: true,
    lider: { id: 'u-carla', nome: 'Carla Nogueira', papel: 'LIDER', area: 'COMERCIAL' },
    avatarUrl: null,
    telefone: '5511987650004',
    ultimoAcessoEm: minutos(-8),
    noRodizio: true,
  },
  {
    id: 'u-beatriz',
    nome: 'Beatriz Lima',
    email: 'beatriz@brl.com.br',
    papel: 'LIDER',
    rotuloPapel: 'Líder Marketing',
    area: 'MARKETING',
    nomeSetor: 'Marketing',
    nivel: 'LIDER',
    situacao: 'ATIVO',
    ativo: true,
    lider: null,
    avatarUrl: null,
    telefone: '5511987650005',
    ultimoAcessoEm: minutos(-90),
    noRodizio: false,
  },
  {
    id: 'u-fernanda',
    nome: 'Fernanda Rocha',
    email: 'fernanda@brl.com.br',
    papel: 'LIDER',
    rotuloPapel: 'Líder Customer Success',
    area: 'CS',
    nomeSetor: 'Customer Success',
    nivel: 'LIDER',
    situacao: 'ATIVO',
    ativo: true,
    lider: null,
    avatarUrl: null,
    telefone: '5511987650006',
    ultimoAcessoEm: minutos(-420),
    noRodizio: false,
  },
];

const SETORES: readonly Documento[] = [
  {
    chave: 'MARKETING',
    nome: 'Marketing',
    descricao: 'Geração e qualificação de demanda.',
    cor: 'ciano',
    base: true,
    ativo: true,
    ordem: 1,
    criadoEm: dias(-400),
    atualizadoEm: dias(-20),
    lideres: [{ id: 'u-beatriz', nome: 'Beatriz Lima' }],
    contagens: null,
  },
  {
    chave: 'COMERCIAL',
    nome: 'Comercial',
    descricao: 'Negociação e fechamento.',
    cor: 'menta',
    base: true,
    ativo: true,
    ordem: 2,
    criadoEm: dias(-400),
    atualizadoEm: dias(-12),
    lideres: [{ id: 'u-carla', nome: 'Carla Nogueira' }],
    contagens: null,
  },
  {
    chave: 'CS',
    nome: 'Customer Success',
    descricao: 'Pós-venda e retenção.',
    cor: 'lima',
    base: true,
    ativo: true,
    ordem: 3,
    criadoEm: dias(-400),
    atualizadoEm: dias(-30),
    lideres: [{ id: 'u-fernanda', nome: 'Fernanda Rocha' }],
    contagens: null,
  },
];

function etapa(
  funilId: string,
  id: string,
  nome: string,
  ordem: number,
  tipo: string,
  prazoDias: number | null,
  probabilidade: number | null,
): Documento {
  return { id, funilId, nome, chave: id, ordem, tipo, prazoDias, probabilidade };
}

const ETAPAS_COMERCIAL: readonly Documento[] = [
  etapa('f-comercial', 'e-qualificado', 'Qualificado', 1, 'ABERTA', 3, 20),
  etapa('f-comercial', 'e-diagnostico', 'Diagnóstico', 2, 'ABERTA', 5, 40),
  etapa('f-comercial', 'e-proposta', 'Proposta', 3, 'ABERTA', 7, 65),
  etapa('f-comercial', 'e-negociacao', 'Negociação', 4, 'ABERTA', 7, 80),
  etapa('f-comercial', 'e-ganho', 'Ganho', 5, 'GANHO', null, 100),
  etapa('f-comercial', 'e-perdido', 'Perdido', 6, 'PERDIDO', null, 0),
];

const ETAPAS_MARKETING: readonly Documento[] = [
  etapa('f-marketing', 'e-lead', 'Lead', 1, 'ABERTA', 2, 10),
  etapa('f-marketing', 'e-mql', 'MQL', 2, 'ABERTA', 4, 30),
  etapa('f-marketing', 'e-passagem', 'Passado ao Comercial', 3, 'GANHO', null, 100),
  etapa('f-marketing', 'e-descartado', 'Descartado', 4, 'PERDIDO', null, 0),
];

const FUNIS: readonly Documento[] = [
  {
    id: 'f-comercial',
    nome: 'Vendas Comercial',
    area: 'COMERCIAL',
    nomeSetor: 'Comercial',
    visibilidade: 'SETOR',
    nivel: 'GERENCIAR',
    veTodos: true,
    base: true,
    ordem: 1,
    ativo: true,
    descricao: 'Funil principal do time comercial.',
    etapas: ETAPAS_COMERCIAL,
  },
  {
    id: 'f-marketing',
    nome: 'Geração de demanda',
    area: 'MARKETING',
    nomeSetor: 'Marketing',
    visibilidade: 'SETOR',
    nivel: 'GERENCIAR',
    veTodos: true,
    base: true,
    ordem: 2,
    ativo: true,
    descricao: 'Captação e qualificação de leads.',
    etapas: ETAPAS_MARKETING,
  },
];

const EMPRESAS: readonly Documento[] = [
  {
    id: 'emp-horizonte',
    nome: 'Escola Horizonte',
    cnpj: '12345678000190',
    cnpjFormatado: '12.345.678/0001-90',
    site: 'horizonte.edu.br',
    email: 'contato@horizonte.edu.br',
    telefone: '5511987651001',
    segmento: 'Educação',
    cidade: 'São Paulo',
    uf: 'SP',
    responsavel: { id: 'u-carla', nome: 'Carla Nogueira' },
    etiquetas: ['educação', 'enterprise'],
    camposPersonalizados: {},
    quantidadeContatos: 2,
    criadoPor: { id: 'u-ana', nome: 'Ana Ribeiro' },
    criadoEm: dias(-120),
    atualizadoEm: dias(-4),
    podeEditar: true,
  },
  {
    id: 'emp-nordeste',
    nome: 'Clínica Nordeste',
    cnpj: '98765432000121',
    cnpjFormatado: '98.765.432/0001-21',
    site: 'clinicanordeste.com.br',
    email: 'adm@clinicanordeste.com.br',
    telefone: '5581987651002',
    segmento: 'Saúde',
    cidade: 'Recife',
    uf: 'PE',
    responsavel: { id: 'u-joao', nome: 'João Batista' },
    etiquetas: ['saúde'],
    camposPersonalizados: {},
    quantidadeContatos: 1,
    criadoPor: { id: 'u-carla', nome: 'Carla Nogueira' },
    criadoEm: dias(-64),
    atualizadoEm: dias(-2),
    podeEditar: true,
  },
  {
    id: 'emp-vertice',
    nome: 'Vértice Logística',
    cnpj: '45678912000133',
    cnpjFormatado: '45.678.912/0001-33',
    site: 'verticelog.com.br',
    email: 'comercial@verticelog.com.br',
    telefone: '5541987651003',
    segmento: 'Logística',
    cidade: 'Curitiba',
    uf: 'PR',
    responsavel: { id: 'u-carla', nome: 'Carla Nogueira' },
    etiquetas: ['logística', 'mid-market'],
    camposPersonalizados: {},
    quantidadeContatos: 1,
    criadoPor: { id: 'u-ana', nome: 'Ana Ribeiro' },
    criadoEm: dias(-30),
    atualizadoEm: dias(-1),
    podeEditar: true,
  },
];

function contato(
  id: string,
  nome: string,
  email: string,
  telefone: string,
  cargo: string,
  empresa: Documento | null,
  responsavel: Documento,
  etiquetas: readonly string[],
  idade: number,
): Documento {
  return {
    id,
    nome,
    email,
    telefone,
    cargo,
    empresa: empresa ? { id: empresa['id'], nome: empresa['nome'] } : null,
    responsavel,
    primeiraOrigem: { tipo: 'SITE', detalhe: 'Formulário de contato' },
    ultimaOrigem: { tipo: 'SITE', detalhe: 'Formulário de contato', em: dias(-idade) },
    conversoes: 1,
    etiquetas,
    camposPersonalizados: {},
    optOutMarketing: false,
    optOutEm: null,
    consentimento: null,
    criadoPor: { id: 'u-ana', nome: 'Ana Ribeiro' },
    criadoEm: dias(-idade),
    atualizadoEm: dias(-1),
    podeEditar: true,
  };
}

const CARLA = { id: 'u-carla', nome: 'Carla Nogueira' };
const JOAO = { id: 'u-joao', nome: 'João Batista' };

const CONTATOS: readonly Documento[] = [
  contato(
    'c-marina',
    'Marina Alvarenga',
    'marina@horizonte.edu.br',
    '5511987652001',
    'Diretora pedagógica',
    EMPRESAS[0],
    CARLA,
    ['decisor'],
    118,
  ),
  contato(
    'c-rodrigo',
    'Rodrigo Teixeira',
    'rodrigo@horizonte.edu.br',
    '5511987652002',
    'Coordenador de TI',
    EMPRESAS[0],
    CARLA,
    ['técnico'],
    96,
  ),
  contato(
    'c-paula',
    'Paula Bezerra',
    'paula@clinicanordeste.com.br',
    '5581987652003',
    'Sócia',
    EMPRESAS[1],
    JOAO,
    ['decisor'],
    60,
  ),
  contato(
    'c-henrique',
    'Henrique Salles',
    'henrique@verticelog.com.br',
    '5541987652004',
    'Head de operações',
    EMPRESAS[2],
    CARLA,
    ['decisor', 'logística'],
    28,
  ),
  contato(
    'c-luiza',
    'Luíza Campos',
    'luiza.campos@gmail.com',
    '5511987652005',
    'Autônoma',
    null,
    JOAO,
    ['inbound'],
    9,
  ),
];

function negocio(
  id: string,
  titulo: string,
  valor: string,
  etapaId: string,
  etapaNome: string,
  posicao: number,
  diasNaEtapa: number,
  contatoRef: Documento,
  empresaRef: Documento | null,
  responsavel: Documento | null,
  status = 'ABERTO',
): Documento {
  return {
    id,
    titulo,
    status,
    valor,
    valorRecorrente: null,
    previsaoFechamento: dias(14),
    motivoPerda: null,
    ganhoEm: null,
    perdidoEm: null,
    etapaDesde: dias(-diasNaEtapa),
    diasNaEtapa,
    parado: diasNaEtapa > 7,
    posicao,
    origem: 'SITE',
    origemDetalhe: 'Formulário de contato',
    utm: null,
    reconversoes: 0,
    ultimaReconversaoEm: null,
    camposPersonalizados: {},
    negocioOrigemId: null,
    funil: { id: 'f-comercial', nome: 'Vendas Comercial', area: 'COMERCIAL' },
    etapa: { id: etapaId, nome: etapaNome, tipo: 'ABERTA' },
    contato: {
      id: contatoRef['id'],
      nome: contatoRef['nome'],
      telefone: contatoRef['telefone'],
      email: contatoRef['email'],
    },
    empresa: empresaRef ? { id: empresaRef['id'], nome: empresaRef['nome'] } : null,
    responsavel,
    criadoPorId: 'u-ana',
    criadoEm: dias(-diasNaEtapa - 10),
    atualizadoEm: dias(-1),
    sdr: null,
    primeiraInteracao: null,
    etapaId,
    funilId: 'f-comercial',
  };
}

const NEGOCIOS: readonly Documento[] = [
  negocio(
    'n-horizonte',
    'Escola Horizonte · plataforma',
    '48000.00',
    'e-proposta',
    'Proposta',
    1,
    4,
    CONTATOS[0],
    EMPRESAS[0],
    CARLA,
  ),
  negocio(
    'n-horizonte-ti',
    'Escola Horizonte · infraestrutura',
    '16500.00',
    'e-diagnostico',
    'Diagnóstico',
    1,
    9,
    CONTATOS[1],
    EMPRESAS[0],
    CARLA,
  ),
  negocio(
    'n-nordeste',
    'Clínica Nordeste · gestão',
    '22400.00',
    'e-negociacao',
    'Negociação',
    1,
    2,
    CONTATOS[2],
    EMPRESAS[1],
    JOAO,
  ),
  negocio(
    'n-vertice',
    'Vértice Logística · roteirização',
    '73900.00',
    'e-qualificado',
    'Qualificado',
    1,
    1,
    CONTATOS[3],
    EMPRESAS[2],
    CARLA,
  ),
  negocio(
    'n-luiza',
    'Luíza Campos · consultoria',
    '5600.00',
    'e-qualificado',
    'Qualificado',
    2,
    6,
    CONTATOS[4],
    null,
    null,
  ),
  {
    ...negocio(
      'n-horizonte-ganho',
      'Escola Horizonte · piloto',
      '18900.00',
      'e-ganho',
      'Ganho',
      1,
      12,
      CONTATOS[0],
      EMPRESAS[0],
      CARLA,
      'GANHO',
    ),
    ganhoEm: dias(-6),
  },
  {
    ...negocio(
      'n-nordeste-ganho',
      'Clínica Nordeste · implantação',
      '31200.00',
      'e-ganho',
      'Ganho',
      2,
      20,
      CONTATOS[2],
      EMPRESAS[1],
      JOAO,
      'GANHO',
    ),
    ganhoEm: dias(-14),
  },
  {
    ...negocio(
      'n-mkt-lead-1',
      'Formulário do site · Marina',
      '0.00',
      'e-lead',
      'Lead',
      1,
      2,
      CONTATOS[0],
      EMPRESAS[0],
      null,
    ),
    funilId: 'f-marketing',
    funil: { id: 'f-marketing', nome: 'Geração de demanda', area: 'MARKETING' },
    etapa: { id: 'e-lead', nome: 'Lead', tipo: 'ABERTA' },
  },
  {
    ...negocio(
      'n-mkt-lead-2',
      'Webinar de outubro · Luíza',
      '0.00',
      'e-mql',
      'MQL',
      1,
      5,
      CONTATOS[4],
      null,
      null,
    ),
    funilId: 'f-marketing',
    funil: { id: 'f-marketing', nome: 'Geração de demanda', area: 'MARKETING' },
    etapa: { id: 'e-mql', nome: 'MQL', tipo: 'ABERTA' },
  },
  {
    ...negocio(
      'n-mkt-passado',
      'Indicação · Vértice Logística',
      '0.00',
      'e-passagem',
      'Passado ao Comercial',
      1,
      8,
      CONTATOS[3],
      EMPRESAS[2],
      null,
      'GANHO',
    ),
    funilId: 'f-marketing',
    funil: { id: 'f-marketing', nome: 'Geração de demanda', area: 'MARKETING' },
    etapa: { id: 'e-passagem', nome: 'Passado ao Comercial', tipo: 'GANHO' },
    ganhoEm: dias(-8),
  },
  {
    ...negocio(
      'n-mkt-descartado',
      'Lista fria · descartado',
      '0.00',
      'e-descartado',
      'Descartado',
      1,
      16,
      CONTATOS[4],
      null,
      null,
      'PERDIDO',
    ),
    funilId: 'f-marketing',
    funil: { id: 'f-marketing', nome: 'Geração de demanda', area: 'MARKETING' },
    etapa: { id: 'e-descartado', nome: 'Descartado', tipo: 'PERDIDO' },
    perdidoEm: dias(-15),
    motivoPerda: 'Fora do perfil',
  },
  {
    ...negocio(
      'n-vertice-perdido',
      'Vértice Logística · piloto',
      '9800.00',
      'e-perdido',
      'Perdido',
      1,
      25,
      CONTATOS[3],
      EMPRESAS[2],
      CARLA,
      'PERDIDO',
    ),
    perdidoEm: dias(-9),
    motivoPerda: 'Preço acima do orçamento',
  },
];

function atividade(
  id: string,
  tipo: string,
  titulo: string,
  status: string,
  prioridade: string,
  venceEm: string,
  responsavel: Documento,
  contatoRef: Documento | null,
  negocioRef: Documento | null,
  atrasada = false,
): Documento {
  return {
    id,
    tipo,
    titulo,
    descricao: null,
    status,
    prioridade,
    venceEm,
    inicioEm: tipo === 'REUNIAO' ? venceEm : null,
    fimEm: tipo === 'REUNIAO' ? minutos(60) : null,
    atrasada,
    aguardandoResultado: false,
    resultadoReuniao: null,
    remarcadaDeId: null,
    grupo: status === 'PENDENTE' ? (atrasada ? 'ATRASADAS' : 'HOJE') : null,
    responsavel,
    criadoPor: { id: 'u-ana', nome: 'Ana Ribeiro' },
    concluidaEm: status === 'CONCLUIDA' ? dias(-1) : null,
    concluidaPor: status === 'CONCLUIDA' ? responsavel : null,
    canceladaEm: null,
    contato: contatoRef
      ? { id: contatoRef['id'], nome: contatoRef['nome'], telefone: contatoRef['telefone'] }
      : null,
    empresa: null,
    negocio: negocioRef
      ? { id: negocioRef['id'], titulo: negocioRef['titulo'], funilId: 'f-comercial' }
      : null,
    google: null,
    criadoEm: dias(-3),
    atualizadoEm: dias(-1),
  };
}

const ATIVIDADES: readonly Documento[] = [
  atividade(
    'a-1',
    'LIGACAO',
    'Ligar para Marina sobre a proposta',
    'PENDENTE',
    'ALTA',
    minutos(90),
    CARLA,
    CONTATOS[0],
    NEGOCIOS[0],
  ),
  atividade(
    'a-2',
    'REUNIAO',
    'Diagnóstico técnico · Horizonte',
    'PENDENTE',
    'MEDIA',
    minutos(240),
    CARLA,
    CONTATOS[1],
    NEGOCIOS[1],
  ),
  atividade(
    'a-3',
    'TAREFA',
    'Enviar contrato para a Clínica Nordeste',
    'PENDENTE',
    'ALTA',
    dias(-1),
    JOAO,
    CONTATOS[2],
    NEGOCIOS[2],
    true,
  ),
  atividade(
    'a-4',
    'TAREFA',
    'Montar escopo de roteirização',
    'PENDENTE',
    'BAIXA',
    dias(3),
    CARLA,
    CONTATOS[3],
    NEGOCIOS[3],
  ),
  atividade(
    'a-5',
    'LIGACAO',
    'Retorno para Luíza',
    'CONCLUIDA',
    'MEDIA',
    dias(-2),
    JOAO,
    CONTATOS[4],
    NEGOCIOS[4],
  ),
];

const NOTIFICACOES: readonly Documento[] = [
  {
    id: 'no-1',
    tipo: 'negocio.atribuido',
    titulo: 'Novo negócio atribuído a você',
    corpo: 'Vértice Logística · roteirização entrou no seu funil.',
    lidaEm: null,
    criadoEm: minutos(-14),
    link: '/funis/comercial/n-vertice',
  },
  {
    id: 'no-2',
    tipo: 'atividade.vencendo',
    titulo: 'Atividade vencendo hoje',
    corpo: 'Ligar para Marina sobre a proposta.',
    lidaEm: null,
    criadoEm: minutos(-55),
    link: '/atividades/a-1',
  },
  {
    id: 'no-3',
    tipo: 'contato.atribuido',
    titulo: 'Contato novo no rodízio',
    corpo: 'Luíza Campos chegou pelo site.',
    lidaEm: minutos(-600),
    criadoEm: minutos(-700),
    link: '/contatos/c-luiza',
  },
];

const FILAS: readonly Documento[] = [
  {
    id: 'fila-comercial',
    nome: 'Comercial',
    area: 'COMERCIAL',
    ativo: true,
    slaMinutos: 15,
    participantes: [
      { id: 'u-carla', nome: 'Carla Nogueira', ativo: true },
      { id: 'u-joao', nome: 'João Batista', ativo: true },
    ],
  },
  {
    id: 'fila-suporte',
    nome: 'Suporte',
    area: 'CS',
    ativo: true,
    slaMinutos: 30,
    participantes: [{ id: 'u-fernanda', nome: 'Fernanda Rocha', ativo: true }],
  },
];

const CANAIS_ATENDIMENTO: readonly Documento[] = [
  { id: 'canal-wa', tipo: 'WHATSAPP', nome: 'WhatsApp Vendas', ativo: true },
  { id: 'canal-site', tipo: 'WEBCHAT', nome: 'Chat do site', ativo: true },
  { id: 'canal-email', tipo: 'EMAIL', nome: 'contato@brl.com.br', ativo: true },
];

const RESPOSTAS_RAPIDAS: readonly Documento[] = [
  {
    id: 'rr-1',
    atalho: '/ola',
    titulo: 'Saudação',
    texto: 'Olá, {{contato.nome}}! Como podemos ajudar hoje?',
    area: null,
    ativo: true,
  },
  {
    id: 'rr-2',
    atalho: '/proposta',
    titulo: 'Envio de proposta',
    texto: 'Acabei de enviar a proposta para o seu e-mail. Qualquer dúvida, estou por aqui.',
    area: 'COMERCIAL',
    ativo: true,
  },
];

/**
 * Senha de todas as contas de demonstração. O modo local não guarda senha de ninguém: ela
 * existe só para a tela de entrar ter o que conferir (e para dar errado quando está errada).
 */
export const SENHA_LOCAL = 'demo1234';

/**
 * Permissões que a API calcula a partir do papel (crmbrl-api, comum/dominio/permissoes.ts).
 * Admin e C-level veem tudo; o líder, o seu setor e a sua equipe; o membro, o que é dele.
 */
function permissoesDoPapel(papel: string, area: string | null): Documento {
  const admin = papel === 'ADMIN';
  const diretoria = admin || papel === 'C_LEVEL';
  const lider = papel === 'LIDER';
  const escopo = (deDiretoria: string, deLider: string, deMembro: string): string =>
    diretoria ? deDiretoria : lider ? deLider : deMembro;

  return {
    gerenciarUsuarios: admin,
    verUsuarios: escopo('TODOS', 'EQUIPE', 'PROPRIOS'),
    configurarFunis: escopo('TODOS', 'AREA', 'NENHUM'),
    verNegocios: escopo('TODOS', 'AREA', 'PROPRIOS'),
    reabrirNegocios: escopo('TODOS', 'AREA', 'NENHUM'),
    verContatos: true,
    editarContatos: escopo('TODOS', 'EQUIPE', 'PROPRIOS'),
    anonimizarContatos: admin,
    verAtividades: escopo('TODOS', 'EQUIPE', 'PROPRIOS'),
    configurarPassagens: diretoria,
    configurarRodizio: escopo('TODOS', 'AREA', 'NENHUM'),
    gerenciarWebhooks: admin,
    verAuditoria: diretoria,
    verLogsTecnicos: admin,
    verDocumentacaoApi: admin,
    areasVisiveis: diretoria ? ['MARKETING', 'COMERCIAL', 'CS'] : area ? [area] : [],
    gerenciarCanais: admin,
    configurarAtendimento: diretoria ? 'TODOS' : lider && area !== 'MARKETING' ? 'AREA' : 'NENHUM',
    importarContatos: diretoria || lider,
  };
}

/** O que `GET auth/eu` responde para um usuário da semente. */
function perfilDoUsuario(usuario: Documento): Documento {
  const papel = String(usuario['papel']);
  const area = (usuario['area'] as string | null) ?? null;

  return {
    usuario: {
      id: usuario['id'],
      nome: usuario['nome'],
      email: usuario['email'],
      papel,
      rotuloPapel: usuario['rotuloPapel'],
      area,
      nomeSetor: usuario['nomeSetor'] ?? null,
      nivel: usuario['nivel'],
      lider: usuario['lider'] ?? null,
      avatarUrl: usuario['avatarUrl'] ?? null,
      telefone: usuario['telefone'] ?? null,
      ultimoAcessoEm: minutos(0),
      doisFatoresAtivo: false,
      horarioDeTrabalho: null,
      horarioDeTrabalhoDefinido: false,
    },
    deveTrocarSenha: false,
    permissoes: permissoesDoPapel(papel, area),
    sessao: { criadaEm: minutos(0), expiraEm: dias(30) },
  };
}

/** Uma conta por papel (e por setor, nos líderes), para a tela de entrar oferecer. */
export interface ContaLocal {
  readonly email: string;
  readonly nome: string;
  readonly papel: string;
  readonly rotuloPapel: string;
}

export const CONTAS_LOCAIS: readonly ContaLocal[] = USUARIOS.map((usuario) => ({
  email: String(usuario['email']),
  nome: String(usuario['nome']),
  papel: String(usuario['papel']),
  rotuloPapel: String(usuario['rotuloPapel']),
}));

/** Perfil da conta com este e-mail; `null` quando não existe. */
export function perfilDoEmail(email: string): Documento | null {
  const procurado = email.trim().toLowerCase();
  const usuario = USUARIOS.find(
    (candidato) => String(candidato['email']).toLowerCase() === procurado,
  );
  return usuario ? perfilDoUsuario(usuario) : null;
}

const PERFIL: Documento = perfilDoUsuario(USUARIOS[0]);

const COLECOES: Readonly<Record<string, readonly Documento[]>> = {
  usuarios: USUARIOS,
  setores: SETORES,
  funis: FUNIS,
  negocios: NEGOCIOS,
  contatos: CONTATOS,
  empresas: EMPRESAS,
  atividades: ATIVIDADES,
  notificacoes: NOTIFICACOES,
  'atendimento/filas': FILAS,
  'atendimento/canais': CANAIS_ATENDIMENTO,
  'atendimento/respostas-rapidas': RESPOSTAS_RAPIDAS,
  'funis/f-comercial/etapas': ETAPAS_COMERCIAL,
  'funis/f-marketing/etapas': ETAPAS_MARKETING,
  'modelos-mensagem': [],
  'atendimento/conversas': [],
  'chat/canais': [],
};

const AVULSOS: Readonly<Record<string, unknown>> = {
  'auth/eu|': PERFIL,
  'atendimento/etiquetas|': ['urgente', 'renovação'],
  'contatos/etiquetas|': [
    { etiqueta: 'decisor', quantidade: 3 },
    { etiqueta: 'inbound', quantidade: 1 },
    { etiqueta: 'técnico', quantidade: 1 },
  ],
  'empresas/etiquetas|': [
    { etiqueta: 'educação', quantidade: 1 },
    { etiqueta: 'saúde', quantidade: 1 },
    { etiqueta: 'logística', quantidade: 1 },
  ],
  'usuarios/equipes|': [
    {
      lider: { id: 'u-carla', nome: 'Carla Nogueira', papel: 'LIDER', area: 'COMERCIAL' },
      membros: [{ id: 'u-joao', nome: 'João Batista', papel: 'MEMBRO', area: 'COMERCIAL' }],
    },
  ],
  'usuarios/opcoes|': USUARIOS.map((usuario) => ({
    id: usuario['id'],
    nome: usuario['nome'],
    papel: usuario['papel'],
    area: usuario['area'],
    avatarUrl: null,
  })),
  'regras-distribuicao|': [],
  'passagens|': [],
  'administracao/saude-do-sistema|': {
    api: { situacao: 'OK', versao: 'local', emLinha: true },
    banco: { situacao: 'OK', latenciaMs: 0 },
    filas: { situacao: 'OK', pendentes: 0 },
    atualizadoEm: minutos(-1),
  },
};

let semeado = false;

export function garantirSemente(): void {
  if (semeado) {
    return;
  }
  semeado = true;

  const versao = avulso<number>(MARCA_SEMENTE, 0);
  if (versao === VERSAO_SEMENTE) {
    return;
  }

  recomecarComDadosDeDemonstracao();
}

export function recomecarComDadosDeDemonstracao(): void {
  for (const [nome, documentos] of Object.entries(COLECOES)) {
    definirColecao(nome, documentos);
  }
  for (const [chave, valor] of Object.entries(AVULSOS)) {
    definirAvulso(chave, valor);
  }
  definirAvulso(MARCA_SEMENTE, VERSAO_SEMENTE);
}

export function perfilDaSemente(): Documento {
  return avulso<Documento>('auth/eu|', PERFIL);
}

/** Sessão aberta no modo local (o avulso `auth/eu|`); `null` depois de sair. */
export function sessaoLocal(): Documento | null {
  return avulso<Documento | null>('auth/eu|', PERFIL);
}

/** Abre a sessão deste perfil. */
export function abrirSessaoLocal(perfil: Documento): Documento {
  definirAvulso('auth/eu|', perfil);
  return perfil;
}

/** Encerra a sessão: `GET auth/eu` passa a responder 401 até entrar de novo. */
export function encerrarSessaoLocal(): void {
  definirAvulso('auth/eu|', null);
}
