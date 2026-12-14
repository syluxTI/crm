import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { type OpcaoFiltro } from '../filtros-pilula/filtros-pilula';
import { FiltroSuspenso } from './filtro-suspenso';

@Component({
  imports: [FiltroSuspenso],
  template: `
    <app-filtro-suspenso
      rotulo="Mostrar atividades"
      rotuloCurto="Mostrar"
      textoVazio="Qualquer"
      [opcoes]="escopos"
      [(selecionado)]="escopo"
    />
    <app-filtro-suspenso
      rotulo="Tipos de atividade"
      rotuloCurto="Tipos"
      multipla
      [opcoes]="tipos"
      [(selecionados)]="marcados"
    />
  `,
})
class Hospedeiro {
  readonly escopos: OpcaoFiltro[] = [
    { id: 'minhas', rotulo: 'Minhas' },
    { id: 'equipe', rotulo: 'Da equipe', contagem: 12 },
    { id: 'todas', rotulo: 'Todas', desabilitada: true, motivo: 'Só para C-level e Admin.' },
  ];
  readonly tipos: OpcaoFiltro[] = [
    { id: 'tarefa', rotulo: 'Tarefa' },
    { id: 'ligacao', rotulo: 'Ligação' },
    { id: 'reuniao', rotulo: 'Reunião' },
  ];
  readonly escopo = signal<string | null>('minhas');
  readonly marcados = signal<readonly string[]>([]);
}

const texto = (elemento: Element | null | undefined) =>
  elemento?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

describe('FiltroSuspenso', () => {
  async function criar() {
    const fixture = TestBed.createComponent(Hospedeiro);
    await fixture.whenStable();
    const raiz = fixture.nativeElement as HTMLElement;
    const filtros = [...raiz.querySelectorAll<HTMLElement>('app-filtro-suspenso')];
    const gatilho = (filtro: HTMLElement) =>
      filtro.querySelector<HTMLButtonElement>('.gatilho') as HTMLButtonElement;
    const painel = (filtro: HTMLElement) =>
      filtro.querySelector<HTMLElement>('.painel') as HTMLElement;
    const opcoes = (filtro: HTMLElement) => [
      ...filtro.querySelectorAll<HTMLButtonElement>('.opcao'),
    ];
    const valor = (filtro: HTMLElement) => texto(filtro.querySelector('.gatilho__valor'));
    const abrir = async (filtro: HTMLElement) => {
      gatilho(filtro).click();
      await fixture.whenStable();
    };
    return {
      fixture,
      raiz,
      escopo: filtros[0],
      tipos: filtros[1],
      gatilho,
      painel,
      opcoes,
      valor,
      abrir,
      hospedeiro: fixture.componentInstance,
    };
  }

  it('o gatilho mostra o rótulo curto e o valor; o painel começa fechado e inerte', async () => {
    const { escopo, gatilho, painel, valor } = await criar();
    expect(texto(escopo.querySelector('.gatilho__rotulo'))).toBe('Mostrar');
    expect(valor(escopo)).toBe('Minhas');
    expect(gatilho(escopo).getAttribute('aria-label')).toBe('Mostrar atividades: Minhas');
    expect(gatilho(escopo).getAttribute('aria-expanded')).toBe('false');
    expect(gatilho(escopo).getAttribute('aria-controls')).toBe(painel(escopo).id);
    expect(painel(escopo).hasAttribute('inert')).toBe(true);
    expect(painel(escopo).classList.contains('painel--aberto')).toBe(false);
  });

  it('abre com o foco na primeira opção e fecha ao escolher, devolvendo o foco', async () => {
    const { fixture, escopo, gatilho, painel, opcoes, valor, abrir, hospedeiro } = await criar();
    await abrir(escopo);
    expect(gatilho(escopo).getAttribute('aria-expanded')).toBe('true');
    expect(painel(escopo).classList.contains('painel--aberto')).toBe(true);
    expect(painel(escopo).hasAttribute('inert')).toBe(false);
    expect(document.activeElement).toBe(opcoes(escopo)[0]);

    opcoes(escopo)[1].click();
    await fixture.whenStable();
    expect(hospedeiro.escopo()).toBe('equipe');
    expect(valor(escopo)).toBe('Da equipe');
    expect(gatilho(escopo).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(gatilho(escopo));
    expect(gatilho(escopo).classList.contains('gatilho--ligado')).toBe(true);
  });

  it('Esc fecha e devolve o foco; as setas andam pelas opções', async () => {
    const { fixture, escopo, gatilho, opcoes, painel, abrir } = await criar();
    await abrir(escopo);
    painel(escopo).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await fixture.whenStable();
    expect(document.activeElement).toBe(opcoes(escopo)[1]);

    painel(escopo).dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await fixture.whenStable();
    expect(document.activeElement).toBe(opcoes(escopo)[2]);

    painel(escopo).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(gatilho(escopo).getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(gatilho(escopo));
  });

  it('opção desabilitada diz o motivo e não muda nada', async () => {
    const { fixture, escopo, opcoes, abrir, hospedeiro } = await criar();
    await abrir(escopo);
    const todas = opcoes(escopo)[2];
    expect(todas.getAttribute('aria-disabled')).toBe('true');
    expect(texto(escopo.querySelector(`#${todas.getAttribute('aria-describedby')}`))).toBe(
      'Só para C-level e Admin.',
    );
    todas.click();
    await fixture.whenStable();
    expect(hospedeiro.escopo()).toBe('minhas');
  });

  it('múltipla: liga e desliga sem fechar, resume no gatilho e limpa', async () => {
    const { fixture, tipos, gatilho, opcoes, valor, abrir, hospedeiro } = await criar();
    await abrir(tipos);
    expect(valor(tipos)).toBe('Todos');

    opcoes(tipos)[1].click();
    await fixture.whenStable();
    expect(hospedeiro.marcados()).toEqual(['ligacao']);
    expect(gatilho(tipos).getAttribute('aria-expanded')).toBe('true');
    expect(valor(tipos)).toBe('Ligação');

    opcoes(tipos)[2].click();
    await fixture.whenStable();
    expect(hospedeiro.marcados()).toEqual(['ligacao', 'reuniao']);
    expect(valor(tipos)).toBe('Ligação +1');
    expect(texto(tipos.querySelector('.gatilho__contagem'))).toBe('2');
    expect(gatilho(tipos).getAttribute('aria-label')).toBe('Tipos de atividade: Ligação, Reunião');

    opcoes(tipos)[1].click();
    await fixture.whenStable();
    expect(hospedeiro.marcados()).toEqual(['reuniao']);
    expect(opcoes(tipos)[1].getAttribute('aria-pressed')).toBe('false');

    const limpar = tipos.querySelector<HTMLButtonElement>('.painel__limpar') as HTMLButtonElement;
    limpar.click();
    await fixture.whenStable();
    expect(hospedeiro.marcados()).toEqual([]);
    expect(limpar.disabled).toBe(true);
    expect(gatilho(tipos).classList.contains('gatilho--ligado')).toBe(false);
  });

  it('clique fora fecha o painel sem devolver o foco', async () => {
    const { fixture, escopo, gatilho, abrir } = await criar();
    await abrir(escopo);
    document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await fixture.whenStable();
    expect(gatilho(escopo).getAttribute('aria-expanded')).toBe('false');
  });
});
