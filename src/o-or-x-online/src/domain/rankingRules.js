export const TAMANHO_JANELA = 9;
const VIZINHOS = 4;

/** Ordena por pontos (desc), desempate por nome, e adiciona a posição. */
export function ordenarRanking(usuarios) {
  return [...usuarios]
    .sort((a, b) => b.pontos - a.pontos || a.nome.localeCompare(b.nome))
    .map((u, i) => ({ ...u, posicao: i + 1 }));
}

/**
 * Janela de 9 itens: 4 acima, o jogador e 4 abaixo.
 * Nas pontas da lista, a janela é deslocada para continuar com 9 itens.
 */
export function janelaDoRanking(lista, uid, tamanho = TAMANHO_JANELA) {
  const idx = lista.findIndex((u) => u.uid === uid);
  const maxInicio = Math.max(0, lista.length - tamanho);
  const inicio = idx < 0 ? 0 : Math.max(0, Math.min(idx - VIZINHOS, maxInicio));
  return lista.slice(inicio, inicio + tamanho);
}
