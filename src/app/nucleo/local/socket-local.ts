import type { SocketTempoReal } from '../tempo-real/socket';

type Ouvinte = (...dados: unknown[]) => void;

export function criarSocketLocal(): SocketTempoReal {
  const ouvintes = new Map<string, Set<Ouvinte>>();
  const quaisquer = new Set<Ouvinte>();
  let ligado = false;

  const disparar = (evento: string, ...dados: unknown[]): void => {
    for (const ouvinte of ouvintes.get(evento) ?? []) {
      ouvinte(...dados);
    }
    for (const ouvinte of quaisquer) {
      ouvinte(evento, ...dados);
    }
  };

  const socket = {
    get connected() {
      return ligado;
    },
    get active() {
      return true;
    },
    on(evento: string, ouvinte: Ouvinte) {
      let lista = ouvintes.get(evento);
      if (!lista) {
        lista = new Set();
        ouvintes.set(evento, lista);
      }
      lista.add(ouvinte);
      if (evento === 'connect' && !ligado) {
        queueMicrotask(() => {
          if (!ligado) {
            ligado = true;
            disparar('connect');
          }
        });
      }
      return socket;
    },
    onAny(ouvinte: Ouvinte) {
      quaisquer.add(ouvinte);
      return socket;
    },
    emit(_evento: string, ..._dados: unknown[]) {
      const confirmacao = _dados.at(-1);
      if (typeof confirmacao === 'function') {
        (confirmacao as (resposta: { ok: true }) => void)({ ok: true });
      }
      return socket;
    },
    connect() {
      if (!ligado) {
        ligado = true;
        queueMicrotask(() => disparar('connect'));
      }
      return socket;
    },
    disconnect() {
      ligado = false;
      return socket;
    },
    removeAllListeners() {
      ouvintes.clear();
      quaisquer.clear();
      return socket;
    },
  };

  return socket as unknown as SocketTempoReal;
}
