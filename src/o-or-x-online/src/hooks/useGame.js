import { useEffect, useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { simboloDoJogador, jogadaValida } from '../domain/gameRules';
import {
  observarPartida, procurarPartida, jogar as jogarNoServidor,
  registrarPontuacao, abandonarEspera,
} from '../services/gameService';
import { useAsyncAction } from './useAsyncAction';

export function useGame(user, perfil) {
  const [gameId, setGameId] = useState(null);
  const [game, setGame] = useState(null);

  useEffect(() => {
    if (!gameId) { setGame(null); return; }
    return observarPartida(gameId, setGame);
  }, [gameId]);

  const gameStatus = game?.status;
  const gameIdAtual = game?.id;

  useEffect(() => {
    if (gameStatus === 'finished') {
      registrarPontuacao(gameIdAtual, user.uid).catch(() => {});
    }
  }, [gameStatus, gameIdAtual, user.uid]);

  const { executar: procurar, loading: procurando } = useAsyncAction(
    async () => setGameId(await procurarPartida(user, perfil)),
    'Erro ao buscar partida'
  );

  const simbolo = game ? simboloDoJogador(game, user.uid) : null;

  const jogar = useCallback((posicao) => {
    if (!game || !jogadaValida(game, simbolo, posicao)) return;
    jogarNoServidor(game.id, user.uid, posicao).catch((e) => Alert.alert('Erro', e.message));
  }, [game, simbolo, user.uid]);

  const sair = useCallback(async () => {
    if (game?.status === 'waiting') await abandonarEspera(game.id).catch(() => {});
    setGameId(null);
  }, [game]);

  return { gameId, game, simbolo, procurando, procurar, jogar, sair };
}
