import { HttpErrorResponse, type HttpRequest } from '@angular/common/http';

import {
  atualizar,
  colecao,
  definirAvulso,
  type Documento,
  encontrar,
  inserir,
  mesclarAvulso,
  novoId,
  remover,
} from './armazem-local';
import { ROTAS, type FormaResposta, type ModoRota, type Rota } from './catalogo-local';
import { DERIVADOS } from './derivados-local';
import {
  abrirSessaoLocal,
  encerrarSessaoLocal,
  garantirSemente,
  perfilDaSemente,
  perfilDoEmail,
  sessaoLocal,
  SENHA_LOCAL,
} from './semente-local';

const CURINGA = ':x';
const POR_PAGINA_PADRAO = 20;

interface Registro {
  readonly rota: Rota;
  readonly padrao: string;
}

interface No {
  readonly filhos: Map<string, No>;
  readonly rotas: Map<string, Registro>;
}

function noVazio(): No {
  return { filhos: new Map(), rotas: new Map() };
}

const raiz = noVazio();

for (const [chave, rota] of Object.entries(ROTAS)) {
  const [metodo, padrao] = chave.split(' ', 2);
  let no = raiz;
  for (const segmento of padrao.split('/')) {
    let proximo = no.filhos.get(segmento);
    if (!proximo) {
      proximo = noVazio();
      no.filhos.set(segmento, proximo);
    }
    no = proximo;
  }
  no.rotas.set(metodo, { rota, padrao });
}

interface Casamento {
  readonly rota: Rota;
  readonly padrao: string;
  readonly ids: readonly string[];
}

function casar(
  no: No,
  metodo: string,
  segmentos: readonly string[],
  indice: number,
  ids: string[],
): Casamento | null {
  if (indice === segmentos.length) {
    const registro = no.rotas.get(metodo);
    return registro ? { rota: registro.rota, padrao: registro.padrao, ids: [...ids] } : null;
  }
  const segmento = segmentos[indice];
  const literal = no.filhos.get(segmento);
  if (literal) {
    const achado = casar(literal, metodo, segmentos, indice + 1, ids);
    if (achado) {
      return achado;
    }
  }
  const curinga = no.filhos.get(CURINGA);
  if (curinga) {
    ids.push(segmento);
    const achado = casar(curinga, metodo, segmentos, indice + 1, ids);
    ids.pop();
    if (achado) {
      return achado;
    }
  }
  return null;
}

function chaveDaColecao(padraoColecao: string, ids: readonly string[]): string {
  let usados = 0;
  return padraoColecao
    .split('/')
    .map((segmento) => (segmento === CURINGA ? (ids[usados++] ?? CURINGA) : segmento))
    .join('/');
}

function numero(valor: string | null, padrao: number): number {
  const convertido = Number(valor);
  return Number.isFinite(convertido) && convertido > 0 ? Math.floor(convertido) : padrao;
}

function textoDe(documento: Documento): string {
  return Object.values(documento)
    .filter((valor): valor is string => typeof valor === 'string')
    .join(' ')
    .toLowerCase();
}

const CAMPOS_IGNORADOS = new Set([
  'pagina',
  'porPagina',
  'limite',
  'cursor',
  'busca',
  'ordenarPor',
  'ordem',
  'direcao',
  'q',
  'de',
  'ate',
  'inicio',
  'fim',
  'incluir',
  'comparar',
  'periodo',
  'fusoHorario',
  'agrupar',
]);

function valorDoCampo(documento: Documento, campo: string): unknown {
  if (campo in documento) {
    return documento[campo];
  }
  if (campo.endsWith('Id')) {
    const dono = documento[campo.slice(0, -2)];
    if (dono && typeof dono === 'object' && !Array.isArray(dono)) {
      return (dono as Documento)['id'];
    }
  }
  return undefined;
}

function filtrar(documentos: readonly Documento[], parametros: URLSearchParams): Documento[] {
  const busca = (parametros.get('busca') ?? parametros.get('q') ?? '').trim().toLowerCase();
  let lista = [...documentos];

  if (busca) {
    lista = lista.filter((documento) => textoDe(documento).includes(busca));
  }

  const vistos = new Set<string>();
  for (const campo of parametros.keys()) {
    if (CAMPOS_IGNORADOS.has(campo) || vistos.has(campo)) {
      continue;
    }
    vistos.add(campo);
    const esperados = parametros.getAll(campo).filter((valor) => valor !== '');
    if (esperados.length === 0) {
      continue;
    }
    const conhecido = lista.some((documento) => valorDoCampo(documento, campo) !== undefined);
    if (!conhecido) {
      continue;
    }
    lista = lista.filter((documento) => {
      const atual = valorDoCampo(documento, campo);
      if (atual === undefined || atual === null) {
        return false;
      }
      if (Array.isArray(atual)) {
        return atual.some((item) => esperados.includes(String(item)));
      }
      return esperados.includes(String(atual));
    });
  }

  return lista;
}

function montarPagina(
  lista: readonly Documento[],
  parametros: URLSearchParams,
): { itens: readonly Documento[]; total: number; pagina: number; porPagina: number } {
  const pagina = numero(parametros.get('pagina'), 1);
  const porPagina = numero(parametros.get('porPagina'), POR_PAGINA_PADRAO);
  const inicio = (pagina - 1) * porPagina;
  return {
    itens: lista.slice(inicio, inicio + porPagina),
    total: lista.length,
    pagina,
    porPagina,
  };
}

function contadores(lista: readonly Documento[]): Documento {
  return {
    minhas: lista.filter((documento) => documento['responsavel'] !== null).length,
    semResponsavel: lista.filter((documento) => !documento['responsavel']).length,
    todas: lista.length,
    naoLidas: lista.filter((documento) => Number(documento['naoLidas'] ?? 0) > 0).length,
  };
}

function naoLidas(lista: readonly Documento[]): number {
  return lista.filter((documento) => documento['lidaEm'] === null || documento['lida'] === false)
    .length;
}

function responderLista(
  chaveColecao: string,
  forma: FormaResposta,
  parametros: URLSearchParams,
): unknown {
  const lista = filtrar(colecao(chaveColecao), parametros);

  switch (forma) {
    case 'pagina': {
      const pagina = montarPagina(lista, parametros);
      if (chaveColecao === 'notificacoes') {
        return { ...pagina, naoLidas: naoLidas(colecao(chaveColecao)) };
      }
      if (chaveColecao === 'atendimento/conversas') {
        return { ...pagina, contadores: contadores(colecao(chaveColecao)) };
      }
      return pagina;
    }
    case 'cursor': {
      const limite = numero(parametros.get('limite'), 50);
      return { itens: lista.slice(0, limite), proximoCursor: null };
    }
    case 'chat':
      return { itens: lista, temAnteriores: false, temPosteriores: false };
    case 'envelope':
      return { itens: lista };
    default:
      return lista;
  }
}

function vazioDaForma(forma: FormaResposta): unknown {
  switch (forma) {
    case 'pagina':
      return { itens: [], total: 0, pagina: 1, porPagina: POR_PAGINA_PADRAO };
    case 'cursor':
      return { itens: [], proximoCursor: null };
    case 'chat':
      return { itens: [], temAnteriores: false, temPosteriores: false };
    case 'envelope':
      return { itens: [] };
    case 'lista':
      return [];
    case 'vazio':
      return null;
    default:
      return {};
  }
}

function corpoComoDocumento(corpo: unknown): Documento {
  if (corpo && typeof corpo === 'object' && !Array.isArray(corpo)) {
    return { ...(corpo as Documento) };
  }
  if (corpo instanceof FormData) {
    const documento: Documento = {};
    for (const [campo, valor] of corpo.entries()) {
      documento[campo] = valor instanceof File ? valor.name : valor;
    }
    return documento;
  }
  return {};
}

function naoEncontrado(url: string): HttpErrorResponse {
  return new HttpErrorResponse({
    status: 404,
    statusText: 'Not Found',
    url,
    error: { codigo: 'nao_encontrado', mensagem: 'Registro não encontrado no banco local.' },
  });
}

function executar(
  modo: ModoRota,
  forma: FormaResposta,
  chaveColecao: string,
  id: string | null,
  parametros: URLSearchParams,
  corpo: Documento,
  chaveAvulso: string,
  url: string,
): unknown {
  switch (modo) {
    case 'lista':
      return responderLista(chaveColecao, forma, parametros);

    case 'item': {
      const documento = id ? encontrar(chaveColecao, id) : undefined;
      if (!documento) {
        throw naoEncontrado(url);
      }
      return documento;
    }

    case 'criar': {
      const molde = MOLDES[chaveColecao];
      const documento = inserir(chaveColecao, molde ? { ...molde, ...corpo } : corpo);
      const envelope = ENVELOPES[chaveColecao];
      return envelope ? envelope(documento) : documento;
    }

    case 'atualizar': {
      if (!id) {
        throw naoEncontrado(url);
      }
      const documento = atualizar(chaveColecao, id, corpo);
      if (documento) {
        return documento;
      }
      return inserir(chaveColecao, { ...corpo, id });
    }

    case 'remover': {
      if (id) {
        remover(chaveColecao, id);
      }
      return forma === 'vazio' ? null : vazioDaForma(forma);
    }

    case 'acao': {
      if (!id) {
        return forma === 'vazio' ? null : { ...corpo, id: novoId() };
      }
      const documento = atualizar(chaveColecao, id, corpo);
      if (forma === 'vazio') {
        return null;
      }
      if (forma === 'lista' || forma === 'pagina' || forma === 'cursor' || forma === 'chat') {
        return responderLista(chaveColecao, forma, parametros);
      }
      return documento ?? { ...corpo, id };
    }

    case 'ler':
      return mesclarAvulso(chaveAvulso, vazioDaForma(forma) as Documento, {});

    case 'mesclar': {
      if (forma === 'vazio') {
        definirAvulso(chaveAvulso, corpo);
        return null;
      }
      return mesclarAvulso(chaveAvulso, {}, corpo);
    }

    case 'limpar':
      definirAvulso(chaveAvulso, null);
      return forma === 'vazio' ? null : vazioDaForma(forma);
  }
}

/** Resposta de erro de uma rota especial (o interceptor a transforma em `HttpErrorResponse`). */
interface Falha {
  readonly falha: RespostaLocal;
}

function falha(status: number, erro: string, mensagem: string): Falha {
  return {
    falha: { status, corpo: { statusCode: status, erro, mensagem, requisicaoId: novoId() } },
  };
}

function ehFalha(resultado: unknown): resultado is Falha {
  return typeof resultado === 'object' && resultado !== null && 'falha' in resultado;
}

const SEM_SESSAO = () => falha(401, 'nao_autenticado', 'Faça login para continuar.');

/**
 * Entrar sem API: o e-mail escolhe de quem é a sessão (uma conta por papel, em
 * `semente-local.ts`) e a senha é a mesma para todas. E-mail que não existe e senha errada dão
 * o mesmo 401 genérico, como na API de verdade (R2.3).
 */
function entrarLocalmente(corpo: Documento): unknown {
  const perfil = perfilDoEmail(String(corpo['email'] ?? ''));
  if (!perfil || String(corpo['senha'] ?? '') !== SENHA_LOCAL) {
    return falha(401, 'nao_autenticado', 'E-mail ou senha inválidos.');
  }
  return abrirSessaoLocal(perfil);
}

const ESPECIAIS: Readonly<Record<string, (corpo: Documento) => unknown>> = {
  'GET auth/eu': () => sessaoLocal() ?? SEM_SESSAO(),
  'POST auth/entrar': (corpo) => entrarLocalmente(corpo),
  'POST auth/entrar/dois-fatores': () => sessaoLocal() ?? SEM_SESSAO(),
  'POST auth/senha': () => perfilDaSemente(),
  'POST auth/sair': () => {
    encerrarSessaoLocal();
    return null;
  },
  'POST auth/sessoes/encerrar-outras': () => ({ encerradas: 0 }),
  'GET auth/dois-fatores': () => ({ ativo: false, codigosRestantes: 0, ativadoEm: null }),
  'POST auth/senha/esqueci': () => ({
    mensagem: 'Se o e-mail existir, enviamos as instruções em instantes.',
  }),
  'POST auth/senha/token': () => ({
    valido: true,
    tipo: 'CONVITE',
    nome: 'Ana Ribeiro',
    email: 'ana@brl.com.br',
  }),
  'PUT usuarios/eu/foto': (corpo) => ({ avatarUrl: (corpo['imagem'] as string | null) ?? null }),
  'DELETE usuarios/eu/foto': () => null,
};

const MOLDES: Readonly<Record<string, Documento>> = {
  contatos: {
    email: null,
    telefone: null,
    cargo: null,
    empresa: null,
    responsavel: null,
    primeiraOrigem: { tipo: 'MANUAL', detalhe: null },
    ultimaOrigem: { tipo: 'MANUAL', detalhe: null, em: null },
    conversoes: 1,
    etiquetas: [],
    camposPersonalizados: {},
    optOutMarketing: false,
    optOutEm: null,
    consentimento: null,
    criadoPor: null,
    podeEditar: true,
  },
  empresas: {
    cnpj: null,
    cnpjFormatado: null,
    site: null,
    email: null,
    telefone: null,
    segmento: null,
    cidade: null,
    uf: null,
    responsavel: null,
    etiquetas: [],
    camposPersonalizados: {},
    quantidadeContatos: 0,
    criadoPor: null,
    podeEditar: true,
  },
  atividades: {
    descricao: null,
    status: 'PENDENTE',
    prioridade: 'MEDIA',
    venceEm: null,
    inicioEm: null,
    fimEm: null,
    atrasada: false,
    grupo: 'SEM_PRAZO',
    responsavel: { id: 'u-ana', nome: 'Ana Ribeiro' },
    criadoPor: { id: 'u-ana', nome: 'Ana Ribeiro' },
    concluidaEm: null,
    concluidaPor: null,
    canceladaEm: null,
    contato: null,
    empresa: null,
    negocio: null,
  },
  usuarios: {
    situacao: 'ATIVO',
    ativo: true,
    nivel: 'MEMBRO',
    rotuloPapel: 'Membro',
    lider: null,
    avatarUrl: null,
    telefone: null,
    ultimoAcessoEm: null,
    noRodizio: false,
  },
};

const ENVELOPES: Readonly<Record<string, (documento: Documento) => unknown>> = {
  contatos: (documento) => ({ criado: true, contato: documento }),
  usuarios: (documento) => ({ usuario: documento, convite: null }),
  'webhooks/entradas': (documento) => ({
    webhook: documento,
    url: `https://local.invalido/webhooks/${String(documento['id'])}`,
    segredo: `local-${String(documento['id']).slice(0, 8)}`,
  }),
  importacoes: (documento) => ({
    ...documento,
    previa: { colunas: [], linhas: [], totalLinhas: 0 },
  }),
  'push/inscricoes': (documento) => ({ id: documento['id'] }),
  'chat/diretas': (documento) => ({ criada: true, canal: documento }),
};

const FORA_DA_V1: Readonly<Record<string, () => unknown>> = {
  'GET saude': () => ({
    status: 'ok',
    versao: 'local',
    ambiente: 'navegador',
    horario: new Date().toISOString(),
    uptimeSegundos: Math.round(performance.now() / 1000),
    banco: { status: 'ok', latenciaMs: 0 },
    migrations: { aplicadas: 0, ultima: null },
    avisos: [],
  }),
};

export interface RespostaLocal {
  readonly status: number;
  readonly corpo: unknown;
}

export function atenderLocalmente(requisicao: HttpRequest<unknown>): RespostaLocal {
  garantirSemente();

  const url = new URL(requisicao.urlWithParams, 'http://local');
  const semVersao = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '');
  const foraDaV1 = FORA_DA_V1[`${requisicao.method} ${semVersao}`];
  if (foraDaV1) {
    return { status: 200, corpo: foraDaV1() };
  }
  const caminho = url.pathname.replace(/^\/api\/v1\/?/, '').replace(/\/$/, '');
  const segmentos = caminho
    .split('/')
    .filter((segmento) => segmento !== '')
    .map((segmento) => decodeURIComponent(segmento));

  const corpo = corpoComoDocumento(requisicao.body);
  const especial = ESPECIAIS[`${requisicao.method} ${caminho}`];
  if (especial) {
    const resultado = especial(corpo);
    if (ehFalha(resultado)) {
      return resultado.falha;
    }
    return { status: resultado === null ? 204 : 200, corpo: resultado };
  }

  const casamento = casar(raiz, requisicao.method, segmentos, 0, []);

  if (!casamento) {
    if (requisicao.method === 'GET') {
      return {
        status: 200,
        corpo: {
          itens: [],
          total: 0,
          pagina: 1,
          porPagina: POR_PAGINA_PADRAO,
          proximoCursor: null,
        },
      };
    }
    return { status: 200, corpo: { ...corpo, id: corpo['id'] ?? novoId() } };
  }

  if (requisicao.method === 'GET') {
    const derivar = DERIVADOS[casamento.padrao];
    if (derivar) {
      return { status: 200, corpo: derivar(casamento.ids, url.searchParams) };
    }
  }

  const [modo, forma, padraoColecao, posId] = casamento.rota;
  const chaveColecao = chaveDaColecao(padraoColecao, casamento.ids);
  const id = posId >= 0 ? (segmentos[posId] ?? null) : null;
  const chaveAvulso = `${padraoColecao}|${casamento.ids.join('|')}`;

  const resultado = executar(
    modo,
    forma,
    chaveColecao,
    id,
    url.searchParams,
    corpo,
    chaveAvulso,
    requisicao.url,
  );

  return { status: resultado === null ? 204 : 200, corpo: resultado };
}
