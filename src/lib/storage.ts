import { GuestbookEntry } from '@/types/guestbook';

// In-memory storage for development (will be replaced with Vercel KV in production)
let guestbookEntries: GuestbookEntry[] = [
  {
    id: '1',
    name: 'Sample User',
    message: 'Welcome to the guestbook! This is a sample entry.',
    timestamp: Date.now() - 86400000,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

export function getAllEntries(): GuestbookEntry[] {
  return guestbookEntries.sort((a, b) => b.timestamp - a.timestamp);
}

export function addEntry(name: string, message: string): GuestbookEntry {
  const entry: GuestbookEntry = {
    id: Date.now().toString(),
    name,
    message,
    timestamp: Date.now(),
    createdAt: new Date().toISOString()
  };
  
  guestbookEntries.push(entry);
  return entry;
}

export function deleteEntry(id: string): boolean {
  const initialLength = guestbookEntries.length;
  guestbookEntries = guestbookEntries.filter(entry => entry.id !== id);
  return guestbookEntries.length < initialLength;
}
