import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { Deslizante } from './deslizante';

@Component({
  imports: [ReactiveFormsModule, Deslizante],
  template: `<app-deslizante
    rotulo="Peso do estágio"
    dica="Vale no cálculo do funil."
    unidade="%"
    [min]="0"
    [max]="200"
    [formControl]="peso"
  />`,
})
class Hospedeiro {
  readonly peso = new FormControl(50, { nonNullable: true });
}

describe('Deslizante', () => {
  it('é um range rotulado que mostra o valor e grava no formulário', async () => {
    const fixture = TestBed.createComponent(Hospedeiro);
    await fixture.whenStable();
    const raiz = fixture.nativeElement as HTMLElement;
    const campo = raiz.querySelector('input') as HTMLInputElement;

    expect(campo.type).toBe('range');
    expect(campo.value).toBe('50');
    expect(raiz.querySelector(`.deslizante__rotulo[for="${campo.id}"]`)?.textContent).toContain(
      'Peso do estágio',
    );
    expect(raiz.querySelector('.deslizante__valor')?.textContent).toBe('50%');
    expect(campo.getAttribute('aria-valuetext')).toBe('50%');
    expect(raiz.querySelector(`#${campo.getAttribute('aria-describedby')}`)?.textContent).toBe(
      'Vale no cálculo do funil.',
    );

    campo.value = '150';
    campo.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.peso.value).toBe(150);
    expect(raiz.querySelector('.deslizante__valor')?.textContent).toBe('150%');

    campo.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(fixture.componentInstance.peso.touched).toBe(true);

    fixture.componentInstance.peso.disable();
    await fixture.whenStable();
    expect(campo.disabled).toBe(true);
  });

  it('posiciona o preenchimento pela fração entre mínimo e máximo', async () => {
    const fixture = TestBed.createComponent(Hospedeiro);
    await fixture.whenStable();
    const pista = (fixture.nativeElement as HTMLElement).querySelector(
      '.deslizante__pista',
    ) as HTMLElement;

    expect(pista.style.getPropertyValue('--completo')).toBe('25');
  });
});
