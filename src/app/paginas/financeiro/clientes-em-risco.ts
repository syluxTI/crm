import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  resource,
} from '@angular/core';

import { Cartao } from '../../ui/cartao/cartao';
import { EstadoVazio } from '../../ui/estado-vazio/estado-vazio';
import { Esqueleto } from '../../ui/esqueleto/esqueleto';
import { Selo } from '../../ui/selo/selo';
import { CelulaTabela } from '../../ui/tabela/celula-tabela';
import { type ColunaTabela, Tabela } from '../../ui/tabela/tabela';
import { FinanceiroApi } from './financeiro.api';
import { ROTULO_NIVEL_RISCO, VARIANTE_NIVEL_RISCO } from './financeiro.tipos';

const COLUNAS: readonly ColunaTabela[] = [
  { id: 'cliente', rotulo: 'Cliente', noCartao: 'titulo' },
  { id: 'nivel', rotulo: 'Risco' },
  { id: 'motivos', rotulo: 'Por quê' },
];

@Component({
  selector: 'app-clientes-em-risco',
  imports: [Cartao, CelulaTabela, EstadoVazio, Esqueleto, Selo, Tabela],
  template: `
    <app-cartao
      titulo="Clientes com risco de cancelar"
      dica="Os clientes com a maior nota de risco: atraso, satisfação baixa e falta de contato."
    >
      @if (risco.hasValue() && risco.value().length === 0) {
        <app-estado-vazio
          compacto
          titulo="Nenhum cliente em risco"
          texto="Ninguém com risco médio ou alto agora."
        />
      } @else if (risco.hasValue()) {
        <app-tabela
          rotulo="Clientes com risco de cancelar"
          densa
          [colunas]="colunas"
          [linhas]="risco.value()"
          [link]="linkDoCliente"
        >
          <ng-template appCelula="cliente" [appCelulaDe]="risco.value()" let-c>
            <span class="risco__nome">{{ c.contato.nome }}</span>
          </ng-template>
          <ng-template appCelula="nivel" [appCelulaDe]="risco.value()" let-c>
            <app-selo [variante]="varianteNivel[c.nivel]"
              >{{ rotuloNivel[c.nivel] }} · {{ c.pontuacao }}</app-selo
            >
          </ng-template>
          <ng-template appCelula="motivos" [appCelulaDe]="risco.value()" let-c>
            <span class="risco__nota">{{ motivos(c.fatores) }}</span>
          </ng-template>
        </app-tabela>
      } @else if (risco.error()) {
        <app-estado-vazio compacto variante="erro" titulo="Não conseguimos carregar o risco" />
      } @else {
        <app-esqueleto altura="8rem" />
      }
    </app-cartao>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }

    .risco__nome {
      font-weight: 600;
    }

    .risco__nota {
      color: var(--cor-texto-suave);
      font: var(--fonte-legenda);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientesEmRisco {
  readonly quantos = input(8);

  private readonly api = inject(FinanceiroApi);

  protected readonly colunas = COLUNAS;
  protected readonly rotuloNivel = ROTULO_NIVEL_RISCO;
  protected readonly varianteNivel = VARIANTE_NIVEL_RISCO;
  protected readonly linkDoCliente = (c: { contato: { id: string } }) => [
    '/contatos',
    c.contato.id,
  ];
  protected readonly risco = resource({
    params: () => this.quantos(),
    loader: ({ params }) => this.api.clientesEmRisco(params),
  });

  protected motivos(fatores: readonly { readonly detalhe: string }[]): string {
    return fatores.map((f) => f.detalhe).join(' · ') || '—';
  }
}
