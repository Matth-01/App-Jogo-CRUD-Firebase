import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function FormContainer({ titulo, children }) {
  return (
    <View style={st.form}>
      <Text style={st.titulo}>{titulo}</Text>
      {children}
    </View>
  );
}

const st = StyleSheet.create({
  form: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: cores.fundo },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
});
