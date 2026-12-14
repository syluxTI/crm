import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

/** Proporção largura/altura do símbolo do Aquiles (327 × 665 px no arquivo original). */
export const PROPORCAO_SIMBOLO = 327 / 665;

/**
 * Logo do Aquiles: o símbolo (a ave na pílula) + o nome em Inter 500. O símbolo troca com o tema
 * por `--logo-imagem` — token definido em `_tokens.scss`, como `--cor-logo` —, então vale em
 * qualquer contêiner com `data-tema` (o catálogo mostra os dois lado a lado).
 * Puramente visual: envolva num link para a visão geral, se for o caso.
 */
@Component({
  selector: 'app-logo',
  template: `
    <span class="logo__simbolo" aria-hidden="true"></span>
    @if (!somenteSimbolo()) {
      <span class="logo__nome" aria-hidden="true">Aquiles</span>
    }
    <span class="visualmente-oculto">Aquiles</span>
  `,
  styleUrl: './logo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'logo',
    '[style.--logo-altura.px]': 'tamanho()',
    '[style.--logo-largura.px]': 'larguraSimbolo()',
  },
})
export class Logo {
  /** Só o símbolo (mobile, navegação recolhida). */
  readonly somenteSimbolo = input(false, { transform: booleanAttribute });
  /** Altura do símbolo em px; o nome escala junto. */
  readonly tamanho = input(28);

  protected readonly larguraSimbolo = computed(
    () => Math.round(this.tamanho() * PROPORCAO_SIMBOLO * 100) / 100,
  );
}
