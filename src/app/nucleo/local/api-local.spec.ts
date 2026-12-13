import { HttpRequest } from '@angular/common/http';

import { atenderLocalmente, type RespostaLocal } from './api-local';
import { CONTAS_LOCAIS, recomecarComDadosDeDemonstracao, SENHA_LOCAL } from './semente-local';

function get(caminho: string): RespostaLocal {
  return atenderLocalmente(new HttpRequest('GET', `/api/v1/${caminho}`));
}

function post(caminho: string, corpo: unknown = null): RespostaLocal {
  return atenderLocalmente(new HttpRequest('POST', `/api/v1/${caminho}`, corpo));
}

function papelDe(resposta: RespostaLocal): unknown {
  const corpo = resposta.corpo as { usuario?: Record<string, unknown> } | null;
  return corpo?.usuario?.['papel'];
}

function permissoesDe(resposta: RespostaLocal): Record<string, unknown> {
  const corpo = resposta.corpo as { permissoes: Record<string, unknown> };
  return corpo.permissoes;
}

describe('Modo local: entrar e sair', () => {
  beforeEach(() => {
    recomecarComDadosDeDemonstracao();
  });

  it('começa com a sessão do Admin da semente', () => {
    const resposta = get('auth/eu');
    expect(resposta.status).toBe(200);
    expect(papelDe(resposta)).toBe('ADMIN');
  });

  it('sair encerra a sessão: `auth/eu` passa a responder 401', () => {
    expect(post('auth/sair').status).toBe(204);

    const depois = get('auth/eu');
    expect(depois.status).toBe(401);
    expect(depois.corpo).toMatchObject({ statusCode: 401, erro: 'nao_autenticado' });
  });

  it('tem uma conta para cada papel', () => {
    const papeis = new Set(CONTAS_LOCAIS.map((conta) => conta.papel));
    expect([...papeis].sort()).toEqual(['ADMIN', 'C_LEVEL', 'LIDER', 'MEMBRO']);
  });

  it('entra com qualquer conta e a sessão passa a ser dela', () => {
    for (const conta of CONTAS_LOCAIS) {
      post('auth/sair');
      const entrada = post('auth/entrar', { email: conta.email, senha: SENHA_LOCAL });

      expect(entrada.status).toBe(200);
      expect(papelDe(entrada)).toBe(conta.papel);
      expect(papelDe(get('auth/eu'))).toBe(conta.papel);
    }
  });

  it('o e-mail não diferencia maiúsculas nem espaços em volta', () => {
    const entrada = post('auth/entrar', { email: '  ANA@BRL.COM.BR ', senha: SENHA_LOCAL });
    expect(entrada.status).toBe(200);
    expect(papelDe(entrada)).toBe('ADMIN');
  });

  it('senha errada e e-mail que não existe dão o mesmo 401 genérico', () => {
    const senhaErrada = post('auth/entrar', { email: 'ana@brl.com.br', senha: 'outra' });
    const semConta = post('auth/entrar', { email: 'ninguem@brl.com.br', senha: SENHA_LOCAL });

    expect(senhaErrada.status).toBe(401);
    expect(semConta.status).toBe(401);
    expect(semConta.corpo).toMatchObject({ mensagem: 'E-mail ou senha inválidos.' });
  });

  it('a sessão errada não entra: depois de 401 continua sem sessão', () => {
    post('auth/sair');
    post('auth/entrar', { email: 'ana@brl.com.br', senha: 'outra' });

    expect(get('auth/eu').status).toBe(401);
  });

  it('as permissões saem do papel: o Admin gerencia usuários, o membro não', () => {
    post('auth/entrar', { email: 'ana@brl.com.br', senha: SENHA_LOCAL });
    const admin = permissoesDe(get('auth/eu'));

    post('auth/entrar', { email: 'joao@brl.com.br', senha: SENHA_LOCAL });
    const membro = permissoesDe(get('auth/eu'));

    expect(admin).toMatchObject({
      gerenciarUsuarios: true,
      verNegocios: 'TODOS',
      areasVisiveis: ['MARKETING', 'COMERCIAL', 'CS'],
    });
    expect(membro).toMatchObject({
      gerenciarUsuarios: false,
      verNegocios: 'PROPRIOS',
      areasVisiveis: ['COMERCIAL'],
    });
  });

  it('o líder vê o setor dele; o C-level, os três', () => {
    post('auth/entrar', { email: 'beatriz@brl.com.br', senha: SENHA_LOCAL });
    expect(permissoesDe(get('auth/eu'))).toMatchObject({
      verNegocios: 'AREA',
      areasVisiveis: ['MARKETING'],
    });

    post('auth/entrar', { email: 'marcos@brl.com.br', senha: SENHA_LOCAL });
    expect(permissoesDe(get('auth/eu'))).toMatchObject({
      verNegocios: 'TODOS',
      configurarPassagens: true,
      gerenciarUsuarios: false,
    });
  });
});
