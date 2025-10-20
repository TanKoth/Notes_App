import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Note } from '../types';
import { colors, spacing } from '../theme';
import { NoteCard } from '../components/NoteCard';
import { IconButton, TopBar } from '../components/TopBar';

type Props = {
  notes: Note[];
  onAdd: () => void;
  onOpen: (id: string) => void;
};

export function ListScreen({ notes, onAdd, onOpen }: Props) {
  return (
    <View style={styles.root}>
      <TopBar title="My Notes" right={<IconButton label="＋" onPress={onAdd} />} />
      {notes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No notes yet</Text>
          <Text style={styles.emptyText}>Tap + to create your first note.</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={styles.list}
          data={notes}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing(1.5) }} />}
          renderItem={({ item }) => (
            <NoteCard note={item} onPress={() => onOpen(item.id)} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing(2) },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  emptyText: { color: colors.subtext, marginTop: spacing(1) },
});
