import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function Button({ titulo, onPress, loading = false, disabled = false, style }) {
  return (
    <TouchableOpacity
      style={[st.btn, (loading || disabled) && st.desabilitado, style]}
      onPress={onPress}
      disabled={loading || disabled}
    >
      <Text style={st.txt}>{loading ? 'Aguarde...' : titulo}</Text>
    </TouchableOpacity>
  );
}

const st = StyleSheet.create({
  btn: { backgroundColor: cores.primaria, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 12, minWidth: 200 },
  desabilitado: { opacity: 0.6 },
  txt: { color: '#fff', fontWeight: 'bold' },
});
