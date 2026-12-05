import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function LinkText({ titulo, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={st.txt}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const st = StyleSheet.create({
  txt: { color: cores.primaria, textAlign: 'center', marginTop: 16 },
});
