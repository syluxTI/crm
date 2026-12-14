import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideMessageCircle, LucideRefreshCw } from '@lucide/angular';

import { erroDaApi, type ErroApi } from '../nucleo/api/erro-api';
import { SessaoService } from '../nucleo/sessao/sessao.service';
import { aoReceber, aoReconectar } from '../nucleo/tempo-real/auxiliares';
import { TempoRealService } from '../nucleo/tempo-real/tempo-real.service';
import { ChatApi } from '../paginas/chat/chat.api';
import {
  previaDoCanal,
  quandoCurto,
  rotuloDoItem,
  textoContagem,
  type ChatCanal,
} from '../paginas/chat/chat.tipos';
import { Avatar } from '../ui/avatar/avatar';
import { Botao } from '../ui/botao/botao';
import { BotaoIcone } from '../ui/botao-icone/botao-icone';
import { fecharAoTocarFora, focoSaiuDe } from '../ui/suspenso';
import { gerarId } from '../ui/tipos';

const LIMITE_DE_CANAIS = 8;

export interface ItemChatTopo {
  readonly canal: ChatCanal;
  readonly previa: string;
  readonly quando: string;
  readonly rotulo: string;
  readonly contagem: string;
  readonly naoLidas: number;
}

export function ordenarParaOTopo(
  canais: readonly ChatCanal[],
  agora: Date = new Date(),
): readonly ItemChatTopo[] {
  return [...canais]
    .filter((canal) => !canal.arquivadoEm)
    .sort((a, b) => {
      const naoLidas = Number(b.naoLidas > 0) - Number(a.naoLidas > 0);
      if (naoLidas !== 0) {
        return naoLidas;
      }
      return (b.ultimaMensagemEm ?? '').localeCompare(a.ultimaMensagemEm ?? '');
    })
    .slice(0, LIMITE_DE_CANAIS)
    .map((canal) => ({
      canal,
      previa: '',
      quando: quandoCurto(canal.ultimaMensagemEm, agora),
      rotulo: rotuloDoItem(canal, false),
      contagem: textoContagem(canal.naoLidas),
      naoLidas: canal.naoLidas,
    }));
}

@Component({
  selector: 'app-chat-topo',
  imports: [RouterLink, Avatar, Botao, BotaoIcone],
  templateUrl: './chat-topo.html',
  styleUrl: './chat-topo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'chat-topo',
    '(focusout)': 'aoPerderFoco($event)',
  },
})
export class ChatTopo {
  private readonly api = inject(ChatApi);
  private readonly sessao = inject(SessaoService);
  private readonly tempoReal = inject(TempoRealService);
  private readonly router = inject(Router);
  private readonly documento = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly botao = viewChild.required('botao', { read: ElementRef<HTMLButtonElement> });

  protected readonly icones = { chat: LucideMessageCircle, recarregar: LucideRefreshCw };
  protected readonly aberto = signal(false);
  protected readonly carregando = signal(false);
  protected readonly falha = signal<ErroApi | null>(null);
  protected readonly idPainel = gerarId('chat-topo');
  protected readonly idTitulo = gerarId('chat-topo-titulo');

  private readonly canais = signal<readonly ChatCanal[] | null>(null);
  private readonly agora = signal(new Date());
  private readonly eu = computed(() => this.sessao.usuario()?.id ?? null);

  protected readonly naoLidas = computed(() => this.tempoReal.naoLidas().chat);
  protected readonly rotulo = computed(() => {
    const total = this.naoLidas();
    if (total <= 0) {
      return 'Chat da equipe';
    }
    return total === 1 ? 'Chat da equipe, 1 não lida' : `Chat da equipe, ${total} não lidas`;
  });
  protected readonly itens = computed<readonly ItemChatTopo[]>(() => {
    const canais = this.canais();
    if (!canais) {
      return [];
    }
    const eu = this.eu();
    return ordenarParaOTopo(canais, this.agora()).map((item) => ({
      ...item,
      previa: previaDoCanal(item.canal, eu),
    }));
  });
  protected readonly esqueleto = [1, 2, 3];

  private pararDeOuvir: (() => void) | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.pararDeOuvir?.());
    aoReceber('chat.atualizado', ({ canalId, canal, removido }) => {
      if (removido) {
        this.canais.update((lista) => lista?.filter((item) => item.id !== canalId) ?? lista);
        return;
      }
      const novo = canal as unknown as ChatCanal | undefined;
      if (!novo?.id || !this.canais()) {
        return;
      }
      this.canais.update((lista) => {
        if (!lista) {
          return lista;
        }
        const indice = lista.findIndex((item) => item.id === novo.id);
        if (indice < 0) {
          return [...lista, novo];
        }
        const copia = lista.slice();
        copia[indice] = novo;
        return copia;
      });
    });
    aoReconectar(() => {
      if (this.aberto()) {
        void this.carregar();
      }
    });
  }

  protected alternar(): void {
    if (this.aberto()) {
      this.fechar(false);
      return;
    }
    this.agora.set(new Date());
    this.aberto.set(true);
    void this.carregar();
    this.pararDeOuvir = fecharAoTocarFora(this.documento, this.host, () => this.fechar(false));
  }

  protected fechar(devolverFoco: boolean): void {
    if (!this.aberto()) {
      return;
    }
    this.aberto.set(false);
    this.pararDeOuvir?.();
    this.pararDeOuvir = null;
    if (devolverFoco) {
      this.botao().nativeElement.focus();
    }
  }

  protected async carregar(): Promise<void> {
    this.carregando.set(true);
    this.falha.set(null);
    try {
      const canais = await this.api.canais();
      this.agora.set(new Date());
      this.canais.set(canais);
    } catch (erro) {
      if (!this.canais()) {
        this.falha.set(erroDaApi(erro));
      }
    } finally {
      this.carregando.set(false);
    }
  }

  protected async abrirTudo(): Promise<void> {
    this.fechar(false);
    await this.router.navigateByUrl('/chat');
  }

  protected aoTeclar(evento: KeyboardEvent): void {
    if (evento.key === 'Escape' && this.aberto()) {
      evento.stopPropagation();
      this.fechar(true);
    }
  }

  protected aoPerderFoco(evento: FocusEvent): void {
    if (this.aberto() && focoSaiuDe(this.host, evento)) {
      this.fechar(false);
    }
  }
}
