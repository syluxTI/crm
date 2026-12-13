import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  numberAttribute,
  signal,
} from '@angular/core';

import { CampoBase } from '../campo/campo-base';
import { Dica } from '../dica/dica';
import { gerarId } from '../tipos';

@Component({
  selector: 'app-deslizante',
  imports: [Dica],
  template: `
    <div class="deslizante">
      <div class="deslizante__topo" [class.visualmente-oculto]="rotuloOculto()">
        <label class="deslizante__rotulo" [for]="id">
          {{ rotulo() }}
          @if (opcional()) {
            <span class="deslizante__opcional">(opcional)</span>
          }
        </label>
        @if (ajuda(); as texto) {
          <app-dica [rotulo]="'Sobre ' + rotulo()" [texto]="texto" />
        }
        @if (!semValor()) {
          <output class="deslizante__valor" [attr.for]="id">{{ textoDoValor() }}</output>
        }
      </div>

      <div
        class="deslizante__pista"
        [class.deslizante__pista--ativa]="arrastando()"
        [style.--completo]="porcentagem()"
      >
        <span class="deslizante__trilho" aria-hidden="true"></span>

        <span class="deslizante__liquido" aria-hidden="true" [style.filter]="filtro">
          <span class="deslizante__preenchido"></span>
          <span class="deslizante__gota"></span>
        </span>

        <span class="deslizante__polegar" aria-hidden="true">
          <span class="deslizante__lente"></span>
        </span>

        <input
          #campo
          type="range"
          class="deslizante__input"
          [id]="id"
          [attr.name]="nome()"
          [min]="min()"
          [max]="max()"
          [step]="passo()"
          [value]="valor()"
          [disabled]="estaDesabilitado()"
          [attr.aria-invalid]="mensagemErro() ? true : null"
          [attr.aria-describedby]="descricao()"
          [attr.aria-valuetext]="textoDoValor()"
          (input)="aoDeslizar($event)"
          (pointerdown)="arrastando.set(true)"
          (pointerup)="arrastando.set(false)"
          (pointercancel)="arrastando.set(false)"
          (keydown)="arrastando.set(true)"
          (keyup)="arrastando.set(false)"
          (blur)="soltar()"
        />
      </div>

      @if (dica(); as texto) {
        <p class="deslizante__dica" [id]="idDica">{{ texto }}</p>
      }
      @if (mensagemErro(); as mensagem) {
        <p class="deslizante__erro" [id]="idErro" role="alert">{{ mensagem }}</p>
      }

      <svg class="deslizante__defs" aria-hidden="true" focusable="false">
        <filter [attr.id]="idFiltro" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="desfoque" />
          <feColorMatrix
            in="desfoque"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
            result="goo"
          />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </svg>
    </div>
  `,
  styleUrl: './deslizante.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'deslizante-host',
    '[class.deslizante-host--desabilitado]': 'estaDesabilitado()',
  },
})
export class Deslizante extends CampoBase<number> {
  readonly valor = model(0);
  readonly nome = input<string | null>(null);
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly passo = input(1, { transform: numberAttribute });
  readonly unidade = input('');
  readonly semValor = input(false, { transform: booleanAttribute });
  readonly formatar = input<((valor: number) => string) | null>(null);

  protected readonly idFiltro = gerarId('goo');
  protected readonly filtro = `url(#${this.idFiltro})`;
  protected readonly arrastando = signal(false);

  protected readonly porcentagem = computed(() => {
    const intervalo = this.max() - this.min();
    if (intervalo <= 0) {
      return 0;
    }
    const bruto = ((this.valor() - this.min()) / intervalo) * 100;
    return Math.min(100, Math.max(0, bruto));
  });

  protected readonly textoDoValor = computed(() => {
    const formatador = this.formatar();
    if (formatador) {
      return formatador(this.valor());
    }
    return `${this.valor()}${this.unidade()}`;
  });

  protected override normalizar(valor: unknown): number {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : this.min();
  }

  protected aoDeslizar(evento: Event): void {
    this.definirValor(Number((evento.target as HTMLInputElement).value));
  }

  protected soltar(): void {
    this.arrastando.set(false);
    this.tocar();
  }
}
