import { randomUUID } from 'expo-crypto';
import { openDatabaseAsync } from 'expo-sqlite';
import { upgrade } from '../db/upgrade';

export const newId = () => `evt_${randomUUID()}`;

export async function openDatabase() {
  const db = await openDatabaseAsync('calm-companion.db');
  try {
    await upgrade(db);
    return db;
  } catch (error) {
    await db.closeAsync();
    throw error;
  }
}
