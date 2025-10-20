import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

type Props = {
  title: string;
  right?: React.ReactNode;
  left?: React.ReactNode;
};

export function TopBar({ title, left, right }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.side}>{left}</View>
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      <View style={styles.side}>{right}</View>
    </View>
  );
}

export function IconButton({ label, onPress, color = colors.primary }: { label: string; onPress: () => void; color?: string }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.8 }]}
      accessibilityRole="button" accessibilityLabel={label}>
      <Text style={[styles.iconText, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(2),
    borderBottomWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  side: { width: 80, flexDirection: 'row', alignItems: 'center', gap: spacing(1) },
  title: { color: colors.text, fontSize: 18, fontWeight: '800' },
  iconBtn: { paddingVertical: spacing(1), paddingHorizontal: spacing(1) },
  iconText: { fontWeight: '800', fontSize: 16 },
});
