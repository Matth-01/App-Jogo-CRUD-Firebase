import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function RankingRow({ posicao, nome, pontos, destaque = false, cabecalho = false }) {
  const fonte = cabecalho ? st.negrito : null;
  return (
    <View style={[st.linha, cabecalho && { backgroundColor: '#eee' }, destaque && { backgroundColor: cores.destaque }]}>
      <Text style={[st.col, { width: 50 }, fonte]}>{cabecalho ? '#' : `${posicao}º`}</Text>
      <Text style={[st.col, { flex: 1 }, fonte]}>{nome}</Text>
      <Text style={[st.col, { width: 70, textAlign: 'right' }, fonte]}>{pontos}</Text>
    </View>
  );
}

const st = StyleSheet.create({
  linha: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  col: { fontSize: 16 },
  negrito: { fontWeight: 'bold' },
});
