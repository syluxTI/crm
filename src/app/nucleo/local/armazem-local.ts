export type Documento = Record<string, unknown>;

interface Banco {
  readonly versao: number;
  colecoes: Record<string, Documento[]>;
  avulsos: Record<string, unknown>;
}

const CHAVE = 'crmbrl.local.v1';
const VERSAO = 1;

function bancoVazio(): Banco {
  return { versao: VERSAO, colecoes: {}, avulsos: {} };
}

function ler(): Banco {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) {
      return bancoVazio();
    }
    const dados = JSON.parse(bruto) as Partial<Banco>;
    if (dados.versao !== VERSAO) {
      return bancoVazio();
    }
    return {
      versao: VERSAO,
      colecoes: dados.colecoes ?? {},
      avulsos: dados.avulsos ?? {},
    };
  } catch {
    return bancoVazio();
  }
}

let banco: Banco | null = null;
let gravacaoAgendada = false;

function atual(): Banco {
  banco ??= ler();
  return banco;
}

function agendarGravacao(): void {
  if (gravacaoAgendada) {
    return;
  }
  gravacaoAgendada = true;
  queueMicrotask(() => {
    gravacaoAgendada = false;
    try {
      localStorage.setItem(CHAVE, JSON.stringify(atual()));
    } catch {}
  });
}

export function novoId(): string {
  const aleatorio = globalThis.crypto?.randomUUID?.();
  if (aleatorio) {
    return aleatorio;
  }
  return `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function agora(): string {
  return new Date().toISOString();
}

export function colecao(nome: string): Documento[] {
  const banco = atual();
  banco.colecoes[nome] ??= [];
  return banco.colecoes[nome];
}

export function temColecao(nome: string): boolean {
  return Array.isArray(atual().colecoes[nome]);
}

export function definirColecao(nome: string, documentos: readonly Documento[]): void {
  atual().colecoes[nome] = [...documentos];
  agendarGravacao();
}

export function inserir(nome: string, documento: Documento): Documento {
  const completo: Documento = {
    id: novoId(),
    criadoEm: agora(),
    atualizadoEm: agora(),
    ...documento,
  };
  colecao(nome).unshift(completo);
  agendarGravacao();
  return completo;
}

export function encontrar(nome: string, id: string): Documento | undefined {
  return colecao(nome).find((documento) => chaveDe(documento) === id);
}

export function atualizar(nome: string, id: string, mudancas: Documento): Documento | undefined {
  const lista = colecao(nome);
  const indice = lista.findIndex((documento) => chaveDe(documento) === id);
  if (indice < 0) {
    return undefined;
  }
  const atualizado: Documento = { ...lista[indice], ...mudancas, atualizadoEm: agora() };
  lista[indice] = atualizado;
  agendarGravacao();
  return atualizado;
}

export function remover(nome: string, id: string): boolean {
  const lista = colecao(nome);
  const indice = lista.findIndex((documento) => chaveDe(documento) === id);
  if (indice < 0) {
    return false;
  }
  lista.splice(indice, 1);
  agendarGravacao();
  return true;
}

export function avulso<T>(chave: string, padrao: T): T {
  const banco = atual();
  if (!(chave in banco.avulsos)) {
    banco.avulsos[chave] = padrao;
    agendarGravacao();
  }
  return banco.avulsos[chave] as T;
}

export function definirAvulso(chave: string, valor: unknown): void {
  atual().avulsos[chave] = valor;
  agendarGravacao();
}

export function mesclarAvulso<T extends Documento>(
  chave: string,
  padrao: T,
  mudancas: Documento,
): T {
  const anterior = avulso<T>(chave, padrao);
  const novo = { ...anterior, ...mudancas } as T;
  definirAvulso(chave, novo);
  return novo;
}

export function chaveDe(documento: Documento): string {
  for (const campo of ['id', 'chave', 'codigo', 'slug'] as const) {
    const valor = documento[campo];
    if (typeof valor === 'string' && valor !== '') {
      return valor;
    }
  }
  return '';
}

export function limpar(): void {
  banco = bancoVazio();
  try {
    localStorage.removeItem(CHAVE);
  } catch {}
}
