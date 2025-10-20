import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Note } from '../types';
import { colors, spacing } from '../theme';

type Props = {
  note: Note;
  onPress: () => void;
  onLongPress?: () => void;
};

export function NoteCard({ note, onPress, onLongPress }: Props) {
  const preview = note.content.trim().replace(/\n/g, ' ');
  return (
    <Pressable onPress={onPress} onLongPress={onLongPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
      accessibilityRole="button" accessibilityLabel={`Open note ${note.title}`}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>{note.title || 'Untitled'}</Text>
        <Text style={styles.date}>{new Date(note.updatedAt).toLocaleString()}</Text>
      </View>
      {!!preview && <Text style={styles.content} numberOfLines={2}>{preview}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    padding: spacing(2),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing(1),
  },
  title: { color: colors.text, fontSize: 16, fontWeight: '700', flex: 1, marginRight: spacing(1) },
  date: { color: colors.subtext, fontSize: 12 },
  content: { color: colors.subtext, fontSize: 14 },
});
