import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function Cell({ valor, onPress, disabled }) {
  return (
    <TouchableOpacity style={st.celula} onPress={onPress} disabled={disabled}>
      <Text style={[st.txt, { color: valor === 'X' ? cores.perigo : cores.primaria }]}>{valor}</Text>
    </TouchableOpacity>
  );
}

const st = StyleSheet.create({
  celula: { width: 100, height: 100, borderWidth: 1, borderColor: '#333', alignItems: 'center', justifyContent: 'center' },
  txt: { fontSize: 48, fontWeight: 'bold' },
});
