import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import RankingRow from '../components/RankingRow';
import { useRanking } from '../hooks/useRanking';

export default function RankingScreen({ user }) {
  const { linhas, carregando } = useRanking(user.uid);

  if (carregando) return <View style={st.centro}><ActivityIndicator /></View>;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={st.titulo}>Ranking</Text>
      <RankingRow cabecalho nome="Nome" pontos="Pontos" />
      {linhas.map((u) => (
        <RankingRow
          key={u.uid}
          posicao={u.posicao}
          nome={u.nome}
          pontos={u.pontos}
          destaque={u.uid === user.uid}
        />
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
});
