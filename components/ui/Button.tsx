import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: ViewStyle;
  textStyle?: TextStyle;
};

const COLORS = {
  primary: '#2563EB',
  secondary: '#111827',
  danger: '#DC2626',
};

export default function Button({ title, onPress, variant = 'primary', style, textStyle }: ButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.base, { backgroundColor: COLORS[variant] }, style]}> 
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});


