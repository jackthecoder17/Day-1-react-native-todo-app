import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';

type FABProps = {
  onPress: () => void;
  style?: ViewStyle;
};

export default function FAB({ onPress, style }: FABProps) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.fab, style]}> 
      <Text style={styles.plus}>＋</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    backgroundColor: '#2563EB',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  plus: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 28,
  },
});


