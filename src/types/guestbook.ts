// Type definitions for guestbook entries
export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  timestamp: number;
  createdAt: string;
}

export interface GuestbookResponse {
  success: boolean;
  data?: GuestbookEntry[] | GuestbookEntry;
  error?: string;
}
