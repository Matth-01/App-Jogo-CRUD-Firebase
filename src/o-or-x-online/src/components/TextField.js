import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { cores } from '../theme';

export default function TextField({ style, ...props }) {
  return <TextInput style={[st.input, style]} placeholderTextColor="#888" {...props} />;
}

const st = StyleSheet.create({
  input: { borderWidth: 1, borderColor: cores.borda, borderRadius: 8, padding: 12, marginBottom: 12 },
});
