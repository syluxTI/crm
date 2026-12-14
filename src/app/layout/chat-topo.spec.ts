import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { entrarComo } from '../nucleo/sessao/sessao-de-teste';
import { provideSocketFalso } from '../nucleo/tempo-real/tempo-real-de-teste';
import { canal } from '../paginas/chat/dados-de-teste';
import { ChatTopo } from './chat-topo';

@Component({ template: '' })
class PaginaFalsa {}

const URL_CANAIS = '/api/v1/chat/canais';

const CANAIS = [
  canal({ id: 'geral', tipo: 'GERAL', nome: 'Geral', ultimaMensagemEm: '2026-12-01T10:00:00Z' }),
  canal({
    id: 'c-lider',
    nome: 'Lançamento',
    naoLidas: 3,
    ultimaMensagemEm: '2026-12-01T09:00:00Z',
    ultimaMensagem: {
      id: 'm1',
      autorId: 'u-ana',
      autorNome: 'Ana Lima',
      resumo: 'Alguém revisou a proposta?',
      excluida: false,
      criadaEm: '2026-12-01T09:00:00Z',
    },
  }),
  canal({ id: 'arquivado', nome: 'Antigo', arquivadoEm: '2026-11-01T10:00:00Z' }),
];

async function microtarefas(): Promise<void> {
  for (let i = 0; i < 6; i++) {
    await Promise.resolve();
  }
}

describe('ChatTopo (chat na barra superior)', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'chat', component: PaginaFalsa }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    entrarComo('COMERCIAL');
  });

  async function criar() {
    const fixture = TestBed.createComponent(ChatTopo);
    fixture.detectChanges();
    await fixture.whenStable();
    const raiz = fixture.nativeElement as HTMLElement;
    const botao = raiz.querySelector('button') as HTMLButtonElement;
    const abrir = async () => {
      botao.click();
      await microtarefas();
      fixture.detectChanges();
      await fixture.whenStable();
    };
    return { fixture, raiz, botao, abrir };
  }

  it('o botão fica fechado e sem painel até alguém clicar', async () => {
    const { raiz, botao } = await criar();
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(raiz.querySelector('.chat-topo__painel')).toBeNull();
    http.expectNone(URL_CANAIS);
  });

  it('abre o painel, busca os canais e põe os não lidos no topo (os arquivados saem)', async () => {
    const { fixture, raiz, botao, abrir } = await criar();
    await abrir();
    expect(botao.getAttribute('aria-expanded')).toBe('true');
    http.expectOne(URL_CANAIS).flush(CANAIS);
    await microtarefas();
    fixture.detectChanges();
    await fixture.whenStable();

    const nomes = [...raiz.querySelectorAll('.chat-topo__nome')].map((item) =>
      item.textContent?.trim(),
    );
    expect(nomes).toEqual(['Lançamento', 'Geral']);
    expect(raiz.querySelector('.chat-topo__contagem')?.textContent?.trim()).toBe('3');
    expect(raiz.querySelector('.chat-topo__previa')?.textContent?.trim()).toBe(
      'Ana: Alguém revisou a proposta?',
    );
    expect(raiz.querySelector('.chat-topo__link')?.getAttribute('href')).toBe('/chat/c-lider');
  });

  it('“Abrir o chat” leva para a tela cheia e fecha o painel', async () => {
    const { fixture, raiz, abrir } = await criar();
    await abrir();
    http.expectOne(URL_CANAIS).flush(CANAIS);
    await microtarefas();
    fixture.detectChanges();
    await fixture.whenStable();

    const abrirTudo = [...raiz.querySelectorAll('button')].find(
      (item) => item.textContent?.trim() === 'Abrir o chat',
    );
    abrirTudo?.click();
    await microtarefas();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/chat');
    expect(raiz.querySelector('.chat-topo__painel')).toBeNull();
  });

  it('Esc fecha e devolve o foco ao botão; sem canais, explica o que fazer', async () => {
    const { fixture, raiz, botao, abrir } = await criar();
    await abrir();
    http.expectOne(URL_CANAIS).flush([]);
    await microtarefas();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(raiz.querySelector('.chat-topo__vazio-titulo')?.textContent?.trim()).toBe(
      'Nenhuma conversa por aqui.',
    );

    raiz
      .querySelector('.chat-topo__ancora')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(botao);
  });

  it('erro na busca: mostra o resumo e deixa tentar de novo', async () => {
    const { fixture, raiz, abrir } = await criar();
    await abrir();
    http
      .expectOne(URL_CANAIS)
      .flush({ mensagem: 'Falha ao carregar.' }, { status: 500, statusText: 'Erro' });
    await microtarefas();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(raiz.querySelector('.chat-topo__estado')?.textContent).toContain('Tentar de novo');

    const tentar = [...raiz.querySelectorAll('button')].find(
      (item) => item.textContent?.trim() === 'Tentar de novo',
    );
    tentar?.click();
    await microtarefas();
    http.expectOne(URL_CANAIS).flush(CANAIS);
    await microtarefas();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(raiz.querySelectorAll('.chat-topo__link').length).toBe(2);
  });

  afterEach(() => {
    http.verify();
  });
});

describe('ChatTopo — balão vermelho do tempo real', () => {
  let falso: ReturnType<typeof provideSocketFalso>;

  beforeEach(() => {
    falso = provideSocketFalso();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'chat', component: PaginaFalsa }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        falso.providers,
      ],
    });
    entrarComo('COMERCIAL');
  });

  it('a contagem aparece no botão e no nome acessível; zerada, some', async () => {
    const fixture = TestBed.createComponent(ChatTopo);
    fixture.detectChanges();
    TestBed.tick();
    await microtarefas();
    falso.ultimo().simularConexao();
    const botao = (fixture.nativeElement as HTMLElement).querySelector(
      'button',
    ) as HTMLButtonElement;
    expect(botao.querySelector('.botao-icone__contagem')).toBeNull();

    falso.ultimo().receber('nao-lidas', { chat: 120, atendimento: 2 });
    await fixture.whenStable();
    expect(botao.querySelector('.botao-icone__contagem')?.textContent?.trim()).toBe('9+');
    expect(botao.getAttribute('aria-label')).toBe('Chat da equipe, 120 não lidas');

    falso.ultimo().receber('nao-lidas', { chat: 0 });
    await fixture.whenStable();
    expect(botao.querySelector('.botao-icone__contagem')).toBeNull();
    expect(botao.getAttribute('aria-label')).toBe('Chat da equipe');
  });
});
