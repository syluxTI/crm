import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';

import { PilulasRota, trazerPilulaParaVista, type ItemPilulaRota } from './pilulas-rota';

@Component({ template: '' })
class PaginaFalsa {}

@Component({
  imports: [PilulasRota],
  template: `<app-pilulas-rota rotulo="Seções" [itens]="itens" />`,
})
class Hospedeiro {
  readonly itens: ItemPilulaRota[] = [
    { rota: '/configuracoes/usuarios', rotulo: 'Usuários' },
    { rota: '/configuracoes/equipe', rotulo: 'Minha equipe' },
    { rota: '/configuracoes/perfil', rotulo: 'Meu perfil' },
  ];
}

function ponteiro(tipo: string, clientX: number, pointerId = 1): PointerEvent {
  return new PointerEvent(tipo, { clientX, pointerId, bubbles: true, button: 0 });
}

describe('PilulasRota', () => {
  async function criar() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'configuracoes/usuarios', component: PaginaFalsa },
          { path: 'configuracoes/equipe', component: PaginaFalsa },
          { path: 'configuracoes/perfil', component: PaginaFalsa },
        ]),
      ],
    });
    const fixture = TestBed.createComponent(Hospedeiro);
    await fixture.whenStable();
    const raiz = fixture.nativeElement as HTMLElement;
    const linha = raiz.querySelector('app-pilulas-rota') as HTMLElement;
    return { fixture, raiz, linha, links: [...raiz.querySelectorAll('a')] };
  }

  it('vira uma navegação nomeada com um link por seção', async () => {
    const { linha, links } = await criar();
    expect(linha.getAttribute('role')).toBe('navigation');
    expect(linha.getAttribute('aria-label')).toBe('Seções');
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Usuários',
      'Minha equipe',
      'Meu perfil',
    ]);
    expect(links[0].getAttribute('href')).toBe('/configuracoes/usuarios');
  });

  it('a seção aberta fica marcada com aria-current', async () => {
    const { fixture, links } = await criar();
    await TestBed.inject(Router).navigateByUrl('/configuracoes/equipe');
    await fixture.whenStable();
    expect(links[1].getAttribute('aria-current')).toBe('page');
    expect(links[1].classList).toContain('pilula--ativa');
    expect(links[0].getAttribute('aria-current')).toBeNull();
  });

  it('arrastar para o lado rola a linha e o clique que fecha o arrasto não navega', async () => {
    const { fixture, linha, links } = await criar();
    Object.defineProperties(linha, {
      scrollWidth: { configurable: true, value: 900 },
      clientWidth: { configurable: true, value: 390 },
      scrollLeft: { configurable: true, writable: true, value: 0 },
    });
    linha.setPointerCapture = vi.fn();
    linha.releasePointerCapture = vi.fn();

    linha.dispatchEvent(ponteiro('pointerdown', 300));
    linha.dispatchEvent(ponteiro('pointermove', 200));
    await fixture.whenStable();
    expect(linha.scrollLeft).toBe(100);
    expect(linha.classList).toContain('pilulas-rota--arrastando');

    linha.dispatchEvent(ponteiro('pointerup', 200));
    await fixture.whenStable();
    expect(linha.classList).not.toContain('pilulas-rota--arrastando');

    const clique = new MouseEvent('click', { bubbles: true, cancelable: true });
    links[2].dispatchEvent(clique);
    expect(clique.defaultPrevented).toBe(true);
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('sem conteúdo escondido não há arrasto nenhum', async () => {
    const { fixture, linha } = await criar();
    Object.defineProperties(linha, {
      scrollWidth: { configurable: true, value: 300 },
      clientWidth: { configurable: true, value: 390 },
      scrollLeft: { configurable: true, writable: true, value: 0 },
    });
    linha.dispatchEvent(ponteiro('pointerdown', 300));
    linha.dispatchEvent(ponteiro('pointermove', 100));
    await fixture.whenStable();
    expect(linha.scrollLeft).toBe(0);
  });

  it('o toque continua rolando pela própria barra, sem virar arrasto', async () => {
    const { fixture, linha } = await criar();
    Object.defineProperties(linha, {
      scrollWidth: { configurable: true, value: 900 },
      clientWidth: { configurable: true, value: 390 },
      scrollLeft: { configurable: true, writable: true, value: 0 },
    });
    linha.dispatchEvent(
      new PointerEvent('pointerdown', { clientX: 300, pointerId: 2, pointerType: 'touch' }),
    );
    linha.dispatchEvent(
      new PointerEvent('pointermove', { clientX: 100, pointerId: 2, pointerType: 'touch' }),
    );
    await fixture.whenStable();
    expect(linha.scrollLeft).toBe(0);
  });

  it('trazerPilulaParaVista rola só o necessário, com 16px de folga', () => {
    const linha = document.createElement('div');
    const pilula = document.createElement('a');
    linha.append(pilula);
    Object.defineProperties(linha, {
      scrollWidth: { configurable: true, value: 640 },
      clientWidth: { configurable: true, value: 390 },
      scrollLeft: { configurable: true, writable: true, value: 0 },
    });
    const scrollTo = vi.fn((opcoes: ScrollToOptions) => {
      linha.scrollLeft = opcoes.left ?? 0;
    });
    linha.scrollTo = scrollTo as unknown as HTMLElement['scrollTo'];
    linha.getBoundingClientRect = () => ({ left: 0, right: 390 }) as DOMRect;
    pilula.getBoundingClientRect = () => ({ left: 511, right: 615 }) as DOMRect;

    trazerPilulaParaVista(pilula, true);
    expect(scrollTo).toHaveBeenCalledWith({ left: 241, behavior: 'instant' });
  });
});
