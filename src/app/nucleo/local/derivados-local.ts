import { colecao, type Documento } from './armazem-local';

type Derivacao = (ids: readonly string[], parametros: URLSearchParams) => unknown;

function agoraIso(): string {
  return new Date().toISOString();
}

function inicioDoDia(deslocamento = 0): string {
  const data = new Date();
  data.setHours(0, 0, 0, 0);
  data.setDate(data.getDate() + deslocamento);
  return data.toISOString();
}

function texto(documento: Documento, campo: string): string {
  const valor = documento[campo];
  return typeof valor === 'string' ? valor : '';
}

function objeto(documento: Documento, campo: string): Documento {
  const valor = documento[campo];
  return valor && typeof valor === 'object' ? (valor as Documento) : {};
}

function negociosDoFunil(funilId: string): Documento[] {
  return colecao('negocios').filter((negocio) => texto(negocio, 'funilId') === funilId);
}

function etapasDoFunil(funilId: string): Documento[] {
  const funil = colecao('funis').find((item) => texto(item, 'id') === funilId);
  const etapas = funil?.['etapas'];
  return Array.isArray(etapas) ? (etapas as Documento[]) : colecao(`funis/${funilId}/etapas`);
}

function resumoEtapa(etapa: Documento): Documento {
  return {
    id: etapa['id'],
    nome: etapa['nome'],
    ordem: etapa['ordem'],
    tipo: etapa['tipo'],
    prazoDias: etapa['prazoDias'] ?? null,
  };
}

function somaValores(negocios: readonly Documento[]): string {
  const total = negocios.reduce(
    (acumulado, negocio) => acumulado + Number(negocio['valor'] ?? 0),
    0,
  );
  return total.toFixed(2);
}

function metricasDoFunil(funilId: string, parametros: URLSearchParams): Documento {
  const funil = colecao('funis').find((item) => texto(item, 'id') === funilId);
  const etapas = etapasDoFunil(funilId);
  const negocios = negociosDoFunil(funilId);

  const porEtapa = etapas.map((etapa) => {
    const daEtapa = negocios.filter((negocio) => texto(negocio, 'etapaId') === texto(etapa, 'id'));
    return {
      etapa: resumoEtapa(etapa),
      negociosAtuais: daEtapa.length,
      valorAtual: somaValores(daEtapa),
      parados: daEtapa.filter((negocio) => negocio['parado'] === true).length,
      entradasNoPeriodo: daEtapa.length,
      saidasNoPeriodo: 0,
      tempoMedioSegundos: daEtapa.length
        ? Math.round(
            (daEtapa.reduce((total, negocio) => total + Number(negocio['diasNaEtapa'] ?? 0), 0) /
              daEtapa.length) *
              86_400,
          )
        : null,
      tempoMedioDias: daEtapa.length
        ? Number(
            (
              daEtapa.reduce((total, negocio) => total + Number(negocio['diasNaEtapa'] ?? 0), 0) /
              daEtapa.length
            ).toFixed(1),
          )
        : null,
    };
  });

  const conversoes = porEtapa.slice(0, -1).map((atual, indice) => {
    const proxima = porEtapa[indice + 1];
    const origem = atual.negociosAtuais;
    const destino = proxima?.negociosAtuais ?? 0;
    return {
      deEtapa: atual.etapa,
      paraEtapa: proxima?.etapa ?? atual.etapa,
      alcancaramOrigem: origem,
      alcancaramDestino: destino,
      taxa: origem > 0 ? Number((destino / origem).toFixed(3)) : null,
    };
  });

  const ganhos = negocios.filter((negocio) => texto(negocio, 'status') === 'GANHO').length;
  const perdidos = negocios.filter((negocio) => texto(negocio, 'status') === 'PERDIDO').length;
  const abertos = negocios.filter((negocio) => texto(negocio, 'status') === 'ABERTO').length;
  const fechados = ganhos + perdidos;

  return {
    funil: {
      id: funilId,
      nome: funil ? funil['nome'] : 'Funil',
      area: funil ? funil['area'] : 'COMERCIAL',
    },
    periodo: {
      de: parametros.get('de') ?? inicioDoDia(-30),
      ate: parametros.get('ate') ?? agoraIso(),
    },
    etapas: porEtapa,
    conversoes,
    coorte: {
      criados: negocios.length,
      abertos,
      ganhos,
      perdidos,
      taxaDeGanho: fechados > 0 ? Number((ganhos / fechados).toFixed(3)) : null,
    },
    cicloMedio: {
      negociosGanhos: ganhos,
      segundos: ganhos > 0 ? 18 * 86_400 : null,
      dias: ganhos > 0 ? 18 : null,
    },
    parados: negocios.filter((negocio) => negocio['parado'] === true).length,
  };
}

function quadroDoFunil(funilId: string, parametros: URLSearchParams): Documento {
  const funil = colecao('funis').find((item) => texto(item, 'id') === funilId);
  const busca = (parametros.get('busca') ?? '').trim().toLowerCase();
  const etiqueta = parametros.get('etiqueta');
  const abertos = negociosDoFunil(funilId).filter(
    (negocio) => texto(negocio, 'status') === 'ABERTO',
  );
  const filtrados = abertos.filter((negocio) => {
    if (busca && !texto(negocio, 'titulo').toLowerCase().includes(busca)) {
      return false;
    }
    if (etiqueta) {
      const etiquetas = negocio['etiquetas'];
      return Array.isArray(etiquetas) && etiquetas.includes(etiqueta);
    }
    return true;
  });

  const colunas = etapasDoFunil(funilId).map((etapa) => {
    const daEtapa = filtrados
      .filter((negocio) => texto(negocio, 'etapaId') === texto(etapa, 'id'))
      .sort((a, b) => Number(a['posicao'] ?? 0) - Number(b['posicao'] ?? 0));
    return {
      etapa,
      total: daEtapa.length,
      valorTotal: somaValores(daEtapa),
      parados: daEtapa.filter((negocio) => negocio['parado'] === true).length,
      negocios: daEtapa,
      temMais: false,
    };
  });

  return {
    funil: {
      id: funilId,
      nome: funil ? funil['nome'] : 'Funil',
      area: funil ? funil['area'] : 'COMERCIAL',
    },
    ativo: funil ? funil['ativo'] !== false : true,
    colunas,
    total: filtrados.length,
    valorTotal: somaValores(filtrados),
  };
}

function cartao(
  chave: string,
  rotulo: string,
  valor: number | null,
  unidade: string,
  melhorQuando: 'maior' | 'menor' | null = 'maior',
): Documento {
  return {
    chave,
    rotulo,
    valor,
    anterior: null,
    variacao: null,
    unidade,
    melhorQuando,
    dica: 'Dados de demonstração guardados neste navegador.',
  };
}

function painelBi(painel: string, parametros: URLSearchParams): Documento {
  const negocios = colecao('negocios');
  const contatos = colecao('contatos');
  const atividades = colecao('atividades');
  const conversas = colecao('atendimento/conversas');
  const abertos = negocios.filter((negocio) => texto(negocio, 'status') === 'ABERTO');
  const ganhos = negocios.filter((negocio) => texto(negocio, 'status') === 'GANHO');
  const valorTotal = Number(somaValores(abertos));

  const cartoesPorPainel: Readonly<Record<string, readonly Documento[]>> = {
    comercial: [
      cartao('negocios_abertos', 'Negócios abertos', abertos.length, 'numero'),
      cartao('valor_em_aberto', 'Valor em aberto', valorTotal, 'moeda'),
      cartao('ganhos', 'Ganhos no período', ganhos.length, 'numero'),
      cartao(
        'ticket_medio',
        'Ticket médio',
        abertos.length ? Math.round(valorTotal / abertos.length) : null,
        'moeda',
      ),
    ],
    marketing: [
      cartao('contatos_novos', 'Contatos novos', contatos.length, 'numero'),
      cartao('mqls', 'MQLs', Math.max(0, contatos.length - 2), 'numero'),
      cartao('taxa_conversao', 'Taxa de conversão', 0.32, 'percentual'),
      cartao('custo_lead', 'Custo por lead', 48, 'moeda', 'menor'),
    ],
    atendimento: [
      cartao('conversas', 'Conversas no período', conversas.length, 'numero'),
      cartao('tempo_resposta', 'Tempo de 1ª resposta', 180, 'segundos', 'menor'),
      cartao('satisfacao', 'Satisfação', 4.6, 'nota'),
      cartao('sla', 'Dentro do SLA', 0.94, 'percentual'),
    ],
    financeiro: [
      cartao('receita', 'Receita reconhecida', Number(somaValores(ganhos)), 'moeda'),
      cartao('inadimplencia', 'Inadimplência', 0.03, 'percentual', 'menor'),
      cartao('contratos', 'Contratos ativos', ganhos.length, 'numero'),
      cartao('prazo_medio', 'Prazo médio de recebimento', 21, 'dias', 'menor'),
    ],
    cs: [
      cartao('clientes', 'Clientes ativos', ganhos.length, 'numero'),
      cartao('churn', 'Churn', 0.02, 'percentual', 'menor'),
      cartao('nps', 'NPS', 62, 'numero'),
      cartao('tarefas', 'Atividades do período', atividades.length, 'numero'),
    ],
  };

  return {
    painel,
    periodo: {
      de: parametros.get('de') ?? inicioDoDia(-30),
      ate: parametros.get('ate') ?? agoraIso(),
    },
    anterior: null,
    geradoEm: agoraIso(),
    filtros: {
      area: parametros.get('area'),
      equipeId: parametros.get('equipeId'),
      pessoaId: parametros.get('pessoaId'),
      funilId: parametros.get('funilId'),
      canalId: parametros.get('canalId'),
      filaId: parametros.get('filaId'),
      comparar: parametros.get('comparar') === 'true',
    },
    cartoes: cartoesPorPainel[painel] ?? cartoesPorPainel['comercial'],
    tabelas: {},
    meta: {},
  };
}

const ROTULO_GRUPO: Readonly<Record<string, string>> = {
  ATRASADAS: 'Atrasadas',
  HOJE: 'Hoje',
  AMANHA: 'Amanhã',
  PROXIMOS_7_DIAS: 'Próximos 7 dias',
  DEPOIS: 'Depois',
  SEM_PRAZO: 'Sem prazo',
};

function atividadesAgrupadas(): Documento {
  const pendentes = colecao('atividades').filter(
    (atividade) => texto(atividade, 'status') === 'PENDENTE',
  );
  const porGrupo = new Map<string, Documento[]>();
  for (const atividade of pendentes) {
    const grupo = texto(atividade, 'grupo') || 'SEM_PRAZO';
    const lista = porGrupo.get(grupo) ?? [];
    lista.push(atividade);
    porGrupo.set(grupo, lista);
  }

  return {
    referencia: {
      agora: agoraIso(),
      fusoHorario: 'America/Sao_Paulo',
      inicioDeHoje: inicioDoDia(0),
      inicioDeAmanha: inicioDoDia(1),
      fimDosProximos7Dias: inicioDoDia(8),
    },
    grupos: [...porGrupo.entries()].map(([grupo, itens]) => ({
      grupo,
      rotulo: ROTULO_GRUPO[grupo] ?? grupo,
      total: itens.length,
      itens,
    })),
  };
}

function agenda(): Documento {
  const atividades = colecao('atividades').filter(
    (atividade) => texto(atividade, 'inicioEm') !== '' && atividade['inicioEm'] !== null,
  );
  return {
    usuarios: colecao('usuarios').map((usuario) => ({
      id: usuario['id'],
      nome: usuario['nome'],
      setor: usuario['area'] ?? null,
      nomeSetor: usuario['nomeSetor'] ?? null,
      avatarUrl: null,
      horarioDeTrabalho: null,
      agendaGoogle: null,
    })),
    itens: atividades.map((atividade) => ({
      id: atividade['id'],
      tipo: atividade['tipo'],
      titulo: atividade['titulo'],
      status: atividade['status'],
      inicioEm: atividade['inicioEm'],
      fimEm: atividade['fimEm'] ?? atividade['inicioEm'],
      responsavelId: objeto(atividade, 'responsavel')['id'] ?? null,
      contato: atividade['contato'] ?? null,
      negocio: atividade['negocio'] ?? null,
      meetLink: null,
    })),
    ocupados: [],
    googleIndisponivel: false,
  };
}

export const DERIVADOS: Readonly<Record<string, Derivacao>> = {
  'funis/:x/metricas': (ids, parametros) => metricasDoFunil(ids[0] ?? '', parametros),
  'funis/:x/quadro': (ids, parametros) => quadroDoFunil(ids[0] ?? '', parametros),
  'bi/:x': (ids, parametros) => painelBi(ids[0] ?? 'comercial', parametros),
  'bi/paineis': () => ({ paineis: ['marketing', 'comercial', 'atendimento', 'financeiro', 'cs'] }),
  'atividades/agrupadas': () => atividadesAgrupadas(),
  'atividades/agenda': () => agenda(),
  'atividades/conflitos': () => ({ conflitos: [] }),
  ligacoes: () => ({ itens: [], proximoCursor: null, total: 0 }),
  'ligacoes/ativas': () => ({ emAndamento: null, tocando: [] }),
  'ligacoes/canais': () => [],
  'ligacoes/configuracao-webrtc': () => ({ stunUrls: [] }),
  'atendimento/atendentes': () =>
    colecao('usuarios').map((usuario) => ({
      id: usuario['id'],
      nome: usuario['nome'],
      papel: usuario['papel'],
      rotuloPapel: usuario['rotuloPapel'],
      avatarUrl: null,
    })),
  'atendimento/etiquetas': () => ['urgente', 'renovação'],
  'auditoria/filtros': () => ({ acoes: [], entidades: [], pessoas: [] }),
  'automacoes/catalogo': () => ({ gatilhos: [], condicoes: [], acoes: [] }),
  'automacoes/opcoes': () => ({ canais: [] }),
  'automacoes/modelos-prontos': () => [],
};
