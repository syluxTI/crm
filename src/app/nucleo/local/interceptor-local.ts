import { HttpErrorResponse, HttpResponse, type HttpInterceptorFn } from '@angular/common/http';
import { defer, type Observable } from 'rxjs';

import { atenderLocalmente } from './api-local';

const PREFIXO = '/api';

/**
 * O front está no modo local (sem API). A tela de entrar usa isto para oferecer as contas de
 * demonstração; ao religar a `crmbrl-api` (MODO-LOCAL.md), ponha `false`.
 */
export const MODO_LOCAL = true;

export const interceptarLocal: HttpInterceptorFn = (requisicao, next) => {
  if (!requisicao.url.startsWith(PREFIXO)) {
    return next(requisicao);
  }

  return defer(async (): Promise<HttpResponse<unknown>> => {
    const { status, corpo } = atenderLocalmente(requisicao);
    // Sem sessão (`auth/eu` depois de sair) e credenciais inválidas saem como erro, para o
    // `interceptor-erros` e as telas tratarem igual ao que a API devolveria.
    if (status >= 400) {
      throw new HttpErrorResponse({
        status,
        statusText: 'Error',
        url: requisicao.urlWithParams,
        error: corpo,
      });
    }
    return new HttpResponse({
      status,
      statusText: status === 204 ? 'No Content' : 'OK',
      url: requisicao.urlWithParams,
      body: status === 204 ? null : corpo,
    });
  }) as Observable<HttpResponse<unknown>>;
};
