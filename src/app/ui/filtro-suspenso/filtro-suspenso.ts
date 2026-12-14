import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { LucideCheck, LucideChevronDown, LucideDynamicIcon } from '@lucide/angular';

import { type OpcaoFiltro } from '../filtros-pilula/filtros-pilula';
import { fecharAoTocarFora, focoSaiuDe } from '../suspenso';
import { gerarId } from '../tipos';

type FocoInicial = 'primeiro' | 'ultimo';

@Component({
  selector: 'app-filtro-suspenso',
  imports: [LucideCheck, LucideChevronDown, LucideDynamicIcon],
  template: `
    <button
      #gatilho
      type="button"
      class="gatilho"
      [class.gatilho--ligado]="destacado()"
      [attr.aria-expanded]="aberto()"
      [attr.aria-controls]="idPainel"
      [attr.aria-label]="nomeAcessivel()"
      (click)="alternar()"
      (keydown)="aoTeclarNoGatilho($event)"
    >
      <span class="gatilho__rotulo">{{ rotuloCurto() ?? rotulo() }}</span>
      <span class="gatilho__valor">{{ resumo() }}</span>
      @if (quantidade() > 1) {
        <span class="gatilho__contagem">{{ quantidade() }}</span>
      }
      <svg lucideChevronDown class="gatilho__seta" aria-hidden="true" [size]="16" />
    </button>

    <div
      class="painel"
      role="group"
      [class.painel--aberto]="aberto()"
      [class.painel--fim]="alinhamento() === 'fim'"
      [id]="idPainel"
      [attr.inert]="aberto() ? null : ''"
      [attr.aria-labelledby]="idTitulo"
      (keydown)="aoTeclarNoPainel($event)"
    >
      <p class="painel__titulo" [id]="idTitulo">{{ rotulo() }}</p>
      <ul class="painel__lista" role="list">
        @for (opcao of opcoes(); track opcao.id) {
          <li class="painel__item" [style.--ordem]="$index">
            <button
              #item
              type="button"
              class="opcao"
              [attr.aria-pressed]="estaLigado(opcao.id)"
              [attr.aria-disabled]="opcao.desabilitada || null"
              [attr.aria-describedby]="
                opcao.desabilitada && opcao.motivo ? idMotivo(opcao.id) : null
              "
              [attr.title]="opcao.desabilitada ? opcao.motivo : null"
              (click)="escolher(opcao)"
            >
              @if (opcao.icone) {
                <span class="opcao__icone" aria-hidden="true">
                  <svg [lucideIcon]="opcao.icone" [size]="16" />
                </span>
              }
              <span class="opcao__rotulo">{{ opcao.rotulo }}</span>
              @if (opcao.contagem !== undefined && opcao.contagem !== null) {
                <span class="opcao__contagem">{{ opcao.contagem }}</span>
              }
              <span class="opcao__visto" aria-hidden="true">
                <svg lucideCheck [size]="14" />
              </span>
            </button>
            @if (opcao.desabilitada && opcao.motivo) {
              <span class="painel__motivo" [id]="idMotivo(opcao.id)">{{ opcao.motivo }}</span>
            }
          </li>
        }
      </ul>
      @if (multipla()) {
        <div class="painel__rodape">
          <button
            type="button"
            class="painel__limpar"
            [disabled]="selecionados().length === 0"
            (click)="limpar()"
          >
            Limpar
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: './filtro-suspenso.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'filtro-suspenso',
    '(focusout)': 'aoPerderFoco($event)',
  },
})
export class FiltroSuspenso {
  readonly opcoes = input.required<readonly OpcaoFiltro[]>();
  readonly rotulo = input.required<string>();
  readonly rotuloCurto = input<string | null>(null);
  readonly multipla = input(false, { transform: booleanAttribute });
  readonly alinhamento = input<'inicio' | 'fim'>('inicio');
  readonly textoVazio = input('Todos');
  readonly selecionado = model<string | null>(null);
  readonly selecionados = model<readonly string[]>([]);

  protected readonly aberto = signal(false);
  protected readonly idPainel = gerarId('filtro-suspenso');
  protected readonly idTitulo = gerarId('filtro-suspenso-titulo');

  private readonly documento = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly gatilho = viewChild.required<ElementRef<HTMLButtonElement>>('gatilho');
  private readonly itens = viewChildren<ElementRef<HTMLButtonElement>>('item');
  private pararDeOuvir: (() => void) | null = null;

  private readonly ligados = computed(
    () => new Set(this.multipla() ? this.selecionados() : [this.selecionado()]),
  );
  private readonly escolhidas = computed(() =>
    this.opcoes().filter((opcao) => this.ligados().has(opcao.id)),
  );

  protected readonly quantidade = computed(() => this.escolhidas().length);

  protected readonly resumo = computed(() => {
    const escolhidas = this.escolhidas();
    if (escolhidas.length === 0) {
      return this.textoVazio();
    }
    const [primeira, ...resto] = escolhidas;
    return resto.length === 0 ? primeira.rotulo : `${primeira.rotulo} +${resto.length}`;
  });

  protected readonly nomeAcessivel = computed(() => {
    const escolhidas = this.escolhidas();
    const valor = escolhidas.length
      ? escolhidas.map((opcao) => opcao.rotulo).join(', ')
      : this.textoVazio();
    return `${this.rotulo()}: ${valor}`;
  });

  protected readonly destacado = computed(() => {
    if (this.multipla()) {
      return this.selecionados().length > 0;
    }
    const atual = this.selecionado();
    return atual !== null && atual !== (this.opcoes()[0]?.id ?? null);
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.pararDeOuvir?.());
  }

  abrir(foco: FocoInicial = 'primeiro'): void {
    const focar = () => this.focarItem(foco === 'ultimo' ? this.itens().length - 1 : 0);
    if (this.aberto()) {
      focar();
      return;
    }
    this.aberto.set(true);
    this.pararDeOuvir = fecharAoTocarFora(this.documento, this.host, () => this.fechar(false));
    afterNextRender(focar, { injector: this.injector });
  }

  fechar(devolverFoco = true): void {
    if (!this.aberto()) {
      return;
    }
    this.aberto.set(false);
    this.pararDeOuvir?.();
    this.pararDeOuvir = null;
    if (devolverFoco) {
      this.gatilho().nativeElement.focus();
    }
  }

  protected alternar(): void {
    if (this.aberto()) {
      this.fechar();
    } else {
      this.abrir();
    }
  }

  protected estaLigado(id: string): boolean {
    return this.ligados().has(id);
  }

  protected idMotivo(id: string): string {
    return `${this.idPainel}-${id}-motivo`;
  }

  protected escolher(opcao: OpcaoFiltro): void {
    if (opcao.desabilitada) {
      return;
    }
    if (!this.multipla()) {
      this.selecionado.set(opcao.id);
      this.fechar();
      return;
    }
    const atuais = this.selecionados();
    this.selecionados.set(
      atuais.includes(opcao.id) ? atuais.filter((id) => id !== opcao.id) : [...atuais, opcao.id],
    );
  }

  protected limpar(): void {
    this.selecionados.set([]);
  }

  protected aoTeclarNoGatilho(evento: KeyboardEvent): void {
    if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      evento.preventDefault();
      this.abrir(evento.key === 'ArrowUp' ? 'ultimo' : 'primeiro');
      return;
    }
    if (evento.key === 'Escape') {
      this.fechar();
    }
  }

  protected aoTeclarNoPainel(evento: KeyboardEvent): void {
    const itens = this.itens().map((item) => item.nativeElement);
    const total = itens.length;
    const atual = itens.indexOf(this.documento.activeElement as HTMLButtonElement);
    switch (evento.key) {
      case 'ArrowDown':
        this.focarItem((atual + 1) % total);
        break;
      case 'ArrowUp':
        this.focarItem((atual - 1 + total) % total);
        break;
      case 'Home':
        this.focarItem(0);
        break;
      case 'End':
        this.focarItem(total - 1);
        break;
      case 'Escape':
        this.fechar();
        break;
      default:
        return;
    }
    evento.preventDefault();
    evento.stopPropagation();
  }

  protected aoPerderFoco(evento: FocusEvent): void {
    if (this.aberto() && focoSaiuDe(this.host, evento)) {
      this.fechar(false);
    }
  }

  private focarItem(indice: number): void {
    this.itens()[indice]?.nativeElement.focus();
  }
}
