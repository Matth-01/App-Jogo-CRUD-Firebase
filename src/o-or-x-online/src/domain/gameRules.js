export const EMPATE = 'EMPATE';
export const PONTOS = { VITORIA: 3, EMPATE: 1, DERROTA: 0 };

const LINHAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export const criarTabuleiro = () => Array(9).fill('');
export const proximoTurno = (simbolo) => (simbolo === 'X' ? 'O' : 'X');

/** Retorna 'X', 'O', 'EMPATE' ou null (partida em andamento). */
export function calcularResultado(board) {
  for (const [a, b, c] of LINHAS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return board.every(Boolean) ? EMPATE : null;
}

export function simboloDoJogador(game, uid) {
  return game.X.uid === uid ? 'X' : 'O';
}

export function jogadaValida(game, simbolo, posicao) {
  return game.status === 'playing' && game.turno === simbolo && !game.board[posicao];
}

/** Função pura: devolve os campos que mudam na partida após a jogada. */
export function aplicarJogada(game, simbolo, posicao) {
  const board = [...game.board];
  board[posicao] = simbolo;
  const vencedor = calcularResultado(board);
  return {
    board,
    turno: proximoTurno(simbolo),
    status: vencedor ? 'finished' : 'playing',
    vencedor,
  };
}

/** 'VITORIA' | 'EMPATE' | 'DERROTA' do ponto de vista de um jogador. */
export function resultadoDoJogador(game, simbolo) {
  if (game.vencedor === EMPATE) return 'EMPATE';
  return game.vencedor === simbolo ? 'VITORIA' : 'DERROTA';
}

export const pontosDoResultado = (resultado) => PONTOS[resultado];
