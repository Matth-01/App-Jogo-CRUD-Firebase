import React from 'react';
import { View, StyleSheet } from 'react-native';
import Cell from './Cell';

export default function Board({ board, onCellPress, disabled }) {
  return (
    <View style={st.tabuleiro}>
      {board.map((valor, i) => (
        <Cell key={i} valor={valor} disabled={disabled || !!valor} onPress={() => onCellPress(i)} />
      ))}
    </View>
  );
}

const st = StyleSheet.create({
  tabuleiro: { width: 300, flexDirection: 'row', flexWrap: 'wrap', marginVertical: 16 },
});
