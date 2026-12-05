import { db } from './firebase';
import {
  criarTabuleiro, simboloDoJogador, jogadaValida, aplicarJogada,
  resultadoDoJogador, pontosDoResultado,
} from '../domain/gameRules';

const partidas = () => db.collection('games');

export const observarPartida = (id, callback) =>
  partidas().doc(id).onSnapshot((snap) =>
    callback(snap.exists ? { id: snap.id, ...snap.data() } : null)
  );

/** Entra em uma partida aguardando adversário ou cria uma nova. Retorna o id. */
export async function procurarPartida(user, perfil) {
  const jogador = { uid: user.uid, nome: perfil.nome };
  const aguardando = await partidas().where('status', '==', 'waiting').limit(20).get();

  const propria = aguardando.docs.find((d) => d.data().X.uid === user.uid);
  if (propria) return propria.id;

  for (const d of aguardando.docs) {
    try {
      await db.runTransaction(async (tx) => {
        const g = await tx.get(d.ref);
        if (!g.exists || g.data().status !== 'waiting') throw new Error('ocupada');
        tx.update(d.ref, { O: jogador, status: 'playing' });
      });
      return d.id;
    } catch (e) { /* partida tomada por outro: tenta a próxima */ }
  }

  const ref = await partidas().add({
    X: jogador, O: null, board: criarTabuleiro(),
    turno: 'X', status: 'waiting', vencedor: null, pontuados: {},
  });
  return ref.id;
}

export function jogar(gameId, uid, posicao) {
  const ref = partidas().doc(gameId);
  return db.runTransaction(async (tx) => {
    const g = (await tx.get(ref)).data();
    const simbolo = simboloDoJogador(g, uid);
    if (!jogadaValida(g, simbolo, posicao)) return;
    tx.update(ref, aplicarJogada(g, simbolo, posicao));
  });
}

/** Soma os pontos do próprio jogador, uma única vez por partida. */
export function registrarPontuacao(gameId, uid) {
  const gRef = partidas().doc(gameId);
  const uRef = db.collection('users').doc(uid);
  return db.runTransaction(async (tx) => {
    const g = await tx.get(gRef);
    const u = await tx.get(uRef);
    const dados = g.data();
    if (!g.exists || dados.status !== 'finished' || dados.pontuados?.[uid]) return;
    const resultado = resultadoDoJogador(dados, simboloDoJogador(dados, uid));
    tx.update(uRef, { pontos: (u.data().pontos || 0) + pontosDoResultado(resultado) });
    tx.update(gRef, { [`pontuados.${uid}`]: true });
  });
}

export const abandonarEspera = (gameId) => partidas().doc(gameId).delete();
