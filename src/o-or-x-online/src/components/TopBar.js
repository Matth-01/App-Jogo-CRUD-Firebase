import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function TopBar({ nome, pontos, onSair }) {
  return (
    <View style={st.topo}>
      <Text style={st.txt}>{nome} • {pontos} pts</Text>
      <TouchableOpacity onPress={onSair}><Text style={st.sair}>Sair</Text></TouchableOpacity>
    </View>
  );
}

const st = StyleSheet.create({
  topo: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: cores.fundoSuave },
  txt: { fontWeight: 'bold' },
  sair: { color: cores.perigo, fontWeight: 'bold' },
});
