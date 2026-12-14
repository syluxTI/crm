import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SessaoService } from '../../nucleo/sessao/sessao.service';
import { PilulasRota, type ItemPilulaRota } from '../../ui/pilulas-rota/pilulas-rota';
import { SECOES_CONFIGURACOES } from './secoes';

/** Como cada seção aparece na frase de topo, na ordem das abas. */
const RESUMO_DA_SECAO: Readonly<Record<string, string>> = {
  usuarios: 'quem usa o CRM',
  equipe: 'a sua equipe',
  distribuicao: 'a distribuição dos leads',
  funis: 'os funis e quem os vê',
  setores: 'os setores e quem os vê',
  passagens: 'as passagens entre funis',
  canais: 'os canais de atendimento',
  atendimento: 'as filas e os horários do atendimento',
  'apps-de-login': 'os apps de login',
  disparos: 'os limites dos disparos',
  assistente: 'o assistente de ajuda',
  sdr: 'o SDR com IA',
  auditoria: 'quem fez o quê no CRM',
  logs: 'os registros técnicos',
  duvidas: 'as dúvidas feitas à IA',
  saude: 'a saúde do sistema',
  perfil: 'o seu perfil',
};

/**
 * Configurações (`/configuracoes`) — TELAS-FASE1 §6: o título, as seções que o usuário acessa
 * (links em pílula; a aberta fica invertida, com `aria-current`) e a seção no `<router-outlet>`.
 * No celular a linha de pílulas rola na horizontal: a da seção aberta é trazida para a área
 * visível ao abrir a tela e a cada troca de seção.
 */
@Component({
  selector: 'app-configuracoes',
  imports: [PilulasRota, RouterOutlet],
  template: `
    <header class="configuracoes__cabecalho">
      <h1 class="texto-display">Configurações</h1>
      <p class="configuracoes__frase">{{ frase() }}</p>
    </header>
    <!-- Com uma seção só (membro: Meu perfil), não há entre o que escolher. -->
    @if (secoes().length > 1) {
      <app-pilulas-rota
        class="configuracoes__secoes"
        rotulo="Seções de configurações"
        [itens]="pilulas()"
      />
    }
    <router-outlet />
  `,
  styles: `
    @use 'mixins' as m;

    :host {
      display: grid;
      // Uma coluna que nunca passa da largura da tela: sem isso, o conteúdo largo de uma seção alarga a coluna e a página rola na horizontal.
      grid-template-columns: minmax(0, 1fr);
      gap: var(--esp-6);
      min-width: 0;
    }

    // O <router-outlet> é um elemento vazio: fora da grade, para não somar um vão a mais.
    router-outlet {
      display: none;
    }

    .configuracoes__cabecalho {
      display: grid;
      gap: var(--esp-3);
    }

    .configuracoes__frase {
      max-width: 48rem;
      color: var(--cor-texto-suave);
      font: var(--fonte-lead);
    }

    .configuracoes__secoes {
      margin-top: calc(-1 * var(--esp-2));

      @include m.abaixo(m.$md) {
        // A linha rola até a borda da tela (o conteúdo da casca tem 16px de margem).
        margin-inline: calc(-1 * var(--esp-4));
        padding-inline: var(--esp-4);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Configuracoes {
  private readonly sessao = inject(SessaoService);

  protected readonly secoes = computed(() =>
    SECOES_CONFIGURACOES.filter((secao) => this.sessao.permite(secao.permite)),
  );
  protected readonly pilulas = computed<readonly ItemPilulaRota[]>(() =>
    this.secoes().map((secao) => ({
      rota: `/configuracoes/${secao.caminho}`,
      rotulo: secao.rotulo,
    })),
  );
  /** A frase de topo fala só do que o papel acessa. */
  protected readonly frase = computed(() => {
    const partes = this.secoes()
      .map((secao) => RESUMO_DA_SECAO[secao.caminho])
      .filter((parte): parte is string => !!parte);
    if (partes.length <= 1) {
      return 'O seu acesso ao CRM.';
    }
    const texto = `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}.`;
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  });
}
