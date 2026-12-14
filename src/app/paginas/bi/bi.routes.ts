import type { Routes } from '@angular/router';

import { exigirPapel, exigirPermissao } from '../../nucleo/sessao/guardas';
import {
  ehCarteiraDeCs,
  ehGestorDaCarteira,
  podeVerFinanceiro,
} from '../financeiro/acesso-financeiro';

/**
 * Rotas de `/bi` (carregadas sob demanda por app.routes.ts). `/bi` abre o primeiro painel que o
 * papel vê; `/bi/:painel` abre um deles (marketing, comercial, cs, atendimento, financeiro);
 * `/bi/indicadores` e `/bi/indicadores/:id` são os painéis de indicadores configuráveis (R33);
 * `/bi/analises` é o histórico das análises com IA (só o Admin).
 *
 * O Financeiro mora dentro do painel financeiro (`/bi/financeiro/…`): contratos, parcelas a
 * receber e régua de cobrança são filhas da mesma tela, abaixo do comutador de seções.
 */
export const ROTAS_BI: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./bi').then((m) => m.Bi) },
  {
    path: 'analises',
    title: 'Análises com IA',
    canActivate: [exigirPapel('ADMIN')],
    loadComponent: () => import('./analise/historico-analises').then((m) => m.HistoricoAnalises),
  },
  {
    path: 'indicadores',
    title: 'Indicadores',
    loadComponent: () => import('./indicadores/indicadores').then((m) => m.Indicadores),
  },
  {
    path: 'indicadores/:id',
    title: 'Indicadores',
    loadComponent: () => import('./indicadores/indicadores').then((m) => m.Indicadores),
  },
  {
    path: 'financeiro',
    loadComponent: () => import('./bi').then((m) => m.Bi),
    children: [
      { path: '', pathMatch: 'full', children: [] },
      {
        path: 'contratos',
        title: 'Contratos',
        canActivate: [exigirPermissao((_p, perfil) => podeVerFinanceiro(perfil.usuario))],
        loadComponent: () => import('../financeiro/contratos').then((m) => m.Contratos),
      },
      {
        path: 'contratos/novo',
        title: 'Novo contrato',
        canActivate: [exigirPermissao((_p, perfil) => ehCarteiraDeCs(perfil.usuario))],
        loadComponent: () => import('../financeiro/contrato-novo').then((m) => m.ContratoNovo),
      },
      {
        path: 'contratos/:id',
        title: 'Contrato',
        canActivate: [exigirPermissao((_p, perfil) => podeVerFinanceiro(perfil.usuario))],
        loadComponent: () =>
          import('../financeiro/contrato-detalhe').then((m) => m.ContratoDetalhePagina),
      },
      {
        path: 'parcelas',
        title: 'Parcelas a receber',
        canActivate: [exigirPermissao((_p, perfil) => podeVerFinanceiro(perfil.usuario))],
        loadComponent: () => import('../financeiro/parcelas').then((m) => m.Parcelas),
      },
      {
        path: 'parcelas/importar',
        title: 'Importar parcelas',
        canActivate: [exigirPermissao((_p, perfil) => ehGestorDaCarteira(perfil.usuario))],
        data: { tipo: 'PARCELAS' },
        loadComponent: () => import('../contatos/importar/importar').then((m) => m.Importar),
      },
      {
        path: 'regua',
        title: 'Régua de cobrança',
        canActivate: [exigirPermissao((_p, perfil) => ehCarteiraDeCs(perfil.usuario))],
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'hoje' },
          {
            path: ':aba',
            loadComponent: () => import('../financeiro/regua').then((m) => m.Regua),
          },
        ],
      },
    ],
  },
  { path: ':painel', loadComponent: () => import('./bi').then((m) => m.Bi) },
];
