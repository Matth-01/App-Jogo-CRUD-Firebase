import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/** abas: [{ chave, titulo }] */
export default function TabBar({ abas, ativa, onChange }) {
  return (
    <View style={st.barra}>
      {abas.map((a) => (
        <TouchableOpacity
          key={a.chave}
          style={[st.aba, ativa === a.chave && st.ativa]}
          onPress={() => onChange(a.chave)}
        >
          <Text style={st.txt}>{a.titulo}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const st = StyleSheet.create({
  barra: { flexDirection: 'row', borderTopWidth: 1, borderColor: '#ddd' },
  aba: { flex: 1, padding: 16, alignItems: 'center' },
  ativa: { backgroundColor: '#e3f2fd' },
  txt: { fontWeight: 'bold' },
});
