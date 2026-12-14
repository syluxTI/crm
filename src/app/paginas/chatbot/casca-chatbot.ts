import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

import { SessaoService } from '../../nucleo/sessao/sessao.service';
import { PilulasRota, type ItemPilulaRota } from '../../ui/pilulas-rota/pilulas-rota';
import { SECOES_CHATBOT } from './secoes';

@Component({
  selector: 'app-casca-chatbot',
  imports: [PilulasRota, RouterOutlet],
  template: `
    <header class="casca-chatbot__cabecalho">
      <h1 class="texto-display">Chatbot</h1>
      <p class="casca-chatbot__frase">{{ frase() }}</p>
    </header>
    @if (secoes().length > 1) {
      <app-pilulas-rota
        class="casca-chatbot__secoes"
        rotulo="Páginas do Chatbot"
        [itens]="secoes()"
      />
    }
    <router-outlet />
  `,
  styles: `
    @use 'mixins' as m;

    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--esp-6);
      min-width: 0;
    }

    router-outlet {
      display: none;
    }

    .casca-chatbot__cabecalho {
      display: grid;
      gap: var(--esp-3);
    }

    .casca-chatbot__frase {
      max-width: 48rem;
      color: var(--cor-texto-suave);
      font: var(--fonte-lead);
    }

    .casca-chatbot__secoes {
      margin-top: calc(-1 * var(--esp-2));

      @include m.abaixo(m.$md) {
        margin-inline: calc(-1 * var(--esp-4));
        padding-inline: var(--esp-4);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CascaChatbot {
  private readonly sessao = inject(SessaoService);
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((evento) => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly secoes = computed<readonly ItemPilulaRota[]>(() =>
    SECOES_CHATBOT.filter((secao) => this.sessao.permite(secao.permite)).map((secao) => ({
      rota: secao.caminho ? `/chatbot/${secao.caminho}` : '/chatbot',
      rotulo: secao.rotulo,
      exato: !secao.caminho,
    })),
  );

  protected readonly frase = computed(() => {
    const atual = this.url();
    const secao =
      SECOES_CHATBOT.find((item) => item.caminho && atual.startsWith(`/chatbot/${item.caminho}`)) ??
      SECOES_CHATBOT[0];
    return secao.frase;
  });
}
