import { TestBed } from '@angular/core/testing';

import { Logo } from './logo';

describe('Logo', () => {
  it('desenha o símbolo decorativo, o nome Aquiles e um texto para leitores de tela', () => {
    const fixture = TestBed.createComponent(Logo);
    fixture.detectChanges();
    const raiz = fixture.nativeElement as HTMLElement;
    const simbolo = raiz.querySelector('.logo__simbolo') as HTMLElement;
    expect(simbolo.getAttribute('aria-hidden')).toBe('true');
    expect(raiz.style.getPropertyValue('--logo-altura')).toBe('28px');
    expect(raiz.style.getPropertyValue('--logo-largura')).toBe('13.77px');
    expect(raiz.querySelector('.logo__nome')?.textContent).toBe('Aquiles');
    expect(raiz.querySelector('.logo__nome')?.getAttribute('aria-hidden')).toBe('true');
    expect(raiz.querySelector('.visualmente-oculto')?.textContent).toBe('Aquiles');
  });

  it('`somenteSimbolo` esconde o nome e `tamanho` define a altura do símbolo', () => {
    const fixture = TestBed.createComponent(Logo);
    fixture.componentRef.setInput('somenteSimbolo', true);
    fixture.componentRef.setInput('tamanho', 40);
    fixture.detectChanges();
    const raiz = fixture.nativeElement as HTMLElement;
    expect(raiz.querySelector('.logo__nome')).toBeNull();
    expect(raiz.style.getPropertyValue('--logo-altura')).toBe('40px');
    expect(raiz.style.getPropertyValue('--logo-largura')).toBe('19.67px');
    expect(raiz.querySelector('.visualmente-oculto')?.textContent).toBe('Aquiles');
  });
});
