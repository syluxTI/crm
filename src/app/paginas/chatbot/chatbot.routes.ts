import type { Routes } from '@angular/router';

/**
 * Rotas de `/chatbot` (carregadas sob demanda por app.routes.ts). A casca traz o título e o
 * comutador de páginas (Fluxos, Prospecção com IA e Automações); as telas de edição abrem
 * inteiras, fora da casca. Os caminhos fixos vêm antes de `:id`.
 */
export const ROTAS_CHATBOT: Routes = [
  {
    path: 'novo',
    title: 'Novo fluxo',
    loadComponent: () => import('./novo-fluxo').then((m) => m.NovoFluxo),
  },
  {
    path: 'automacoes/nova',
    title: 'Nova automação',
    loadComponent: () => import('../automacoes/editor-automacao').then((m) => m.EditorAutomacao),
  },
  {
    path: 'automacoes/:id',
    title: 'Automação',
    loadComponent: () => import('../automacoes/editor-automacao').then((m) => m.EditorAutomacao),
  },
  {
    path: 'prospeccao/:id',
    title: 'Prospecção',
    loadComponent: () =>
      import('../prospeccao/detalhe-prospeccao').then((m) => m.DetalheProspeccaoPagina),
  },
  {
    path: '',
    loadComponent: () => import('./casca-chatbot').then((m) => m.CascaChatbot),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./chatbot').then((m) => m.Chatbot),
      },
      {
        path: 'prospeccao',
        title: 'Prospecção com IA',
        loadComponent: () => import('../prospeccao/prospeccao').then((m) => m.Prospeccao),
      },
      {
        path: 'automacoes',
        title: 'Automações',
        loadComponent: () => import('../automacoes/automacoes').then((m) => m.Automacoes),
      },
    ],
  },
  {
    path: ':id',
    title: 'Fluxo do chatbot',
    loadComponent: () => import('./editor-fluxo').then((m) => m.EditorFluxo),
  },
];
