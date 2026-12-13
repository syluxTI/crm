/**
 * Cores e fonte dos gráficos, lidas dos tokens do tema em uso (DESIGN-SYSTEM.md §2.2): nada de
 * cor fixa no desenho, assim claro e escuro saem certos.
 */
export interface PaletaGrafico {
  /** As quatro cores de dado, na ordem fixa: ciano, menta, lima, coral. */
  readonly dados: readonly [string, string, string, string];
  readonly texto: string;
  readonly textoSuave: string;
  readonly textoFraco: string;
  readonly borda: string;
  readonly superficie: string;
  readonly flutuante: string;
  /** Contorno de 1px dos preenchimentos de dado (só no tema claro; transparente no escuro). */
  readonly contornoDado: string;
  readonly erro: string;
  readonly familia: string;
}

/** Lê o valor computado de uma propriedade personalizada (`--cor-texto`) na raiz. */
function token(estilo: CSSStyleDeclaration, nome: string, padrao: string): string {
  const valor = estilo.getPropertyValue(nome).trim();
  return valor || padrao;
}

export function lerPaleta(raiz: HTMLElement): PaletaGrafico {
  const estilo = getComputedStyle(raiz);
  return {
    dados: [
      token(estilo, '--dado-1', '#f0eee6'),
      token(estilo, '--dado-2', '#afada8'),
      token(estilo, '--dado-3', '#777673'),
      token(estilo, '--dado-4', '#3fbf82'),
    ],
    texto: token(estilo, '--cor-texto', '#f0eee6'),
    textoSuave: token(estilo, '--cor-texto-suave', 'rgba(240,238,230,.62)'),
    textoFraco: token(estilo, '--cor-texto-fraco', 'rgba(240,238,230,.3)'),
    borda: token(estilo, '--cor-borda', 'rgba(240,238,230,.13)'),
    superficie: token(estilo, '--cor-superficie', 'rgba(240,238,230,.04)'),
    flutuante: token(estilo, '--cor-flutuante', '#121213'),
    contornoDado: token(estilo, '--cor-contorno-dado', 'transparent'),
    erro: token(estilo, '--cor-erro', '#e8503a'),
    familia: token(estilo, '--familia', 'sans-serif'),
  };
}
