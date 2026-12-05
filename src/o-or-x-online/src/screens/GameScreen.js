import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import Board from '../components/Board';
import Button from '../components/Button';
import { useGame } from '../hooks/useGame';
import { EMPATE } from '../domain/gameRules';
import { cores } from '../theme';

// Apresentação: transforma o estado da partida em texto para o usuário
function mensagemStatus(game, simbolo) {
  if (game.status === 'waiting') return 'Aguardando adversário...';
  if (game.status === 'playing') {
    return game.turno === simbolo ? 'Sua vez!' : `Vez de ${game[game.turno].nome}...`;
  }
  if (game.vencedor === EMPATE) return 'Empate!';
  return game.vencedor === simbolo ? 'Você venceu! 🎉' : 'Você perdeu.';
}

export default function GameScreen({ user, perfil }) {
  const { gameId, game, simbolo, procurando, procurar, jogar, sair } = useGame(user, perfil);

  if (!gameId) {
    return (
      <View style={st.centro}>
        <Text style={st.titulo}>Jogo da Velha</Text>
        <Text style={st.sub}>Vitória = 3 pts • Empate = 1 pt</Text>
        <Button titulo="Nova partida" onPress={procurar} loading={procurando} />
      </View>
    );
  }

  if (!game) return <View style={st.centro}><ActivityIndicator /></View>;

  return (
    <View style={st.centro}>
      <Text style={st.sub}>{game.X.nome} (X) vs {game.O ? game.O.nome : '???'} (O)</Text>
      <Text style={st.titulo}>{mensagemStatus(game, simbolo)}</Text>
      <Board
        board={game.board}
        onCellPress={jogar}
        disabled={game.status !== 'playing' || game.turno !== simbolo}
      />
      <Button
        titulo={game.status === 'finished' ? 'Voltar / Nova partida' : 'Sair da partida'}
        onPress={sair}
      />
    </View>
  );
}

const st = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  sub: { fontSize: 14, color: cores.textoSuave, marginBottom: 8, textAlign: 'center' },
});
