import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injector,
  input,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

const FOLGA_ROLAGEM = 16;
const ARRASTO_MINIMO = 6;

export interface ItemPilulaRota {
  readonly rota: string | readonly string[];
  readonly rotulo: string;
  readonly exato?: boolean;
}

export function trazerPilulaParaVista(pilula: HTMLElement, instantaneo = false): void {
  const linha = pilula.parentElement;
  if (!linha || linha.scrollWidth <= linha.clientWidth) {
    return;
  }
  const caixaLinha = linha.getBoundingClientRect();
  const caixa = pilula.getBoundingClientRect();
  let deslocamento = 0;
  if (caixa.left < caixaLinha.left + FOLGA_ROLAGEM) {
    deslocamento = caixa.left - caixaLinha.left - FOLGA_ROLAGEM;
  } else if (caixa.right > caixaLinha.right - FOLGA_ROLAGEM) {
    deslocamento = caixa.right - caixaLinha.right + FOLGA_ROLAGEM;
  }
  if (deslocamento === 0) {
    return;
  }
  const destino = linha.scrollLeft + deslocamento;
  if (typeof linha.scrollTo === 'function') {
    linha.scrollTo({ left: destino, behavior: instantaneo ? 'instant' : 'auto' });
  } else {
    linha.scrollLeft = destino;
  }
}

@Component({
  selector: 'app-pilulas-rota',
  imports: [RouterLink, RouterLinkActive],
  template: `
    @for (item of itens(); track item.rotulo) {
      <a
        #pilula
        class="pilula"
        routerLinkActive="pilula--ativa"
        ariaCurrentWhenActive="page"
        [routerLink]="item.rota"
        [routerLinkActiveOptions]="{ exact: !!item.exato }"
        (isActiveChange)="$event && mostrar(pilula)"
        (click)="aoClicar($event)"
        >{{ item.rotulo }}</a
      >
    }
  `,
  styleUrl: './pilulas-rota.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'pilulas-rota rolagem-horizontal',
    role: 'navigation',
    '[attr.aria-label]': 'rotulo()',
    '(pointerdown)': 'comecarArrasto($event)',
    '(pointermove)': 'arrastar($event)',
    '(pointerup)': 'soltar($event)',
    '(pointercancel)': 'soltar($event)',
    '[class.pilulas-rota--arrastando]': 'arrastando',
  },
})
export class PilulasRota {
  readonly itens = input.required<readonly ItemPilulaRota[]>();
  readonly rotulo = input.required<string>();
  readonly semRolagemAutomatica = input(false, { transform: booleanAttribute });

  protected arrastando = false;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private primeiraRolagem = true;
  private inicioX = 0;
  private inicioRolagem = 0;
  private ponteiro: number | null = null;
  private moveu = false;

  protected mostrar(pilula: HTMLElement): void {
    if (this.semRolagemAutomatica()) {
      return;
    }
    const instantaneo = this.primeiraRolagem;
    this.primeiraRolagem = false;
    afterNextRender(() => trazerPilulaParaVista(pilula, instantaneo), { injector: this.injector });
  }

  protected comecarArrasto(evento: PointerEvent): void {
    if (evento.pointerType === 'touch' || evento.button !== 0) {
      return;
    }
    if (this.host.scrollWidth <= this.host.clientWidth) {
      return;
    }
    this.ponteiro = evento.pointerId;
    this.inicioX = evento.clientX;
    this.inicioRolagem = this.host.scrollLeft;
    this.moveu = false;
  }

  protected arrastar(evento: PointerEvent): void {
    if (this.ponteiro !== evento.pointerId) {
      return;
    }
    const distancia = evento.clientX - this.inicioX;
    if (!this.moveu && Math.abs(distancia) < ARRASTO_MINIMO) {
      return;
    }
    if (!this.moveu) {
      this.moveu = true;
      this.arrastando = true;
      this.host.setPointerCapture?.(evento.pointerId);
    }
    evento.preventDefault();
    this.host.scrollLeft = this.inicioRolagem - distancia;
  }

  protected soltar(evento: PointerEvent): void {
    if (this.ponteiro !== evento.pointerId) {
      return;
    }
    this.host.releasePointerCapture?.(evento.pointerId);
    this.ponteiro = null;
    this.arrastando = false;
  }

  protected aoClicar(evento: MouseEvent): void {
    if (this.moveu) {
      evento.preventDefault();
      evento.stopPropagation();
      this.moveu = false;
    }
  }
}
