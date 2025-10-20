import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from './types';

const NOTES_KEY = 'notes:v1';

export async function loadNotes(): Promise<Note[]> {
  try {
    const raw = await AsyncStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Note[];
    // basic validation
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    console.warn('Failed to load notes', e);
    return [];
  }
}

export async function saveNotes(notes: Note[]): Promise<void> {
  try {
    const raw = JSON.stringify(notes);
    await AsyncStorage.setItem(NOTES_KEY, raw);
  } catch (e) {
    console.warn('Failed to save notes', e);
  }
}
