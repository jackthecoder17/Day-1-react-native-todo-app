import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

type Props = {
  value: string;
  onChange: (color: string) => void;
  colors?: string[];
};

const DEFAULT_COLORS = ['#FFFFFF', '#FEF3C7', '#FFEDD5', '#DBEAFE', '#FCE7F3', '#DCFCE7'];

export default function ColorSwatchRow({ value, onChange, colors = DEFAULT_COLORS }: Props) {
  return (
    <View style={styles.row}>
      {colors.map((c) => {
        const selected = value === c;
        return (
          <TouchableOpacity
            key={c}
            style={[styles.swatch, { backgroundColor: c, borderColor: selected ? '#2563EB' : '#E5E7EB', borderWidth: selected ? 2 : 1 }]}
            onPress={() => onChange(c)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 6,
  },
});


