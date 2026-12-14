import type { Perfil, Permissoes } from '../../nucleo/sessao/perfil';

export interface SecaoChatbot {
  /** Caminho dentro de `/chatbot` (vazio: a lista de fluxos). */
  readonly caminho: string;
  readonly rotulo: string;
  readonly frase: string;
  readonly permite: (permissoes: Permissoes, perfil: Perfil) => boolean;
}

export const SECOES_CHATBOT: readonly SecaoChatbot[] = [
  {
    caminho: '',
    rotulo: 'Fluxos',
    frase: 'Fluxos que recebem o cliente, fazem as primeiras perguntas e passam para uma pessoa.',
    permite: () => true,
  },
  {
    caminho: 'prospeccao',
    rotulo: 'Prospecção com IA',
    frase: 'O SDR com IA começa a conversa com contatos da base, um a um ou em lote.',
    permite: () => true,
  },
  {
    caminho: 'automacoes',
    rotulo: 'Automações',
    frase: 'Regras que trabalham por você: gatilhos, ações e cadências.',
    permite: () => true,
  },
];
