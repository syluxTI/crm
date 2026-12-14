import { ChangeDetectionStrategy, Component, computed, model, output } from '@angular/core';

import { CampoData } from '../../ui/campo-data/campo-data';
import { problemaDoPeriodo } from './periodo';

/**
 * Par "De" e "Até" das telas de administração (auditoria, logs, dúvidas): um campo limita o
 * outro e o fim antes do início mostra o erro no segundo campo. `(mudou)` avisa a tela a cada
 * data escolhida, para ela consultar de novo.
 */
@Component({
  selector: 'app-filtro-periodo',
  imports: [CampoData],
  template: `
    <app-campo-data
      [rotulo]="rotuloDe()"
      [valor]="de()"
      [maximo]="ate()"
      (valorChange)="escolher('de', $event)"
    />
    <app-campo-data
      [rotulo]="rotuloAte()"
      [valor]="ate()"
      [minimo]="de()"
      [erro]="problema()"
      (valorChange)="escolher('ate', $event)"
    />
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltroPeriodo {
  readonly de = model<string | null>(null);
  readonly ate = model<string | null>(null);
  readonly rotuloDe = model('De');
  readonly rotuloAte = model('Até');
  readonly mudou = output<void>();

  protected readonly problema = computed(() => problemaDoPeriodo(this.de(), this.ate()));

  protected escolher(campo: 'de' | 'ate', valor: string | null): void {
    if (campo === 'de') {
      this.de.set(valor);
    } else {
      this.ate.set(valor);
    }
    this.mudou.emit();
  }
}
