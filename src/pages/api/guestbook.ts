import type { NextApiRequest, NextApiResponse } from 'next';
import { GuestbookEntry, GuestbookResponse } from '@/types/guestbook';
import { getAllEntries, addEntry, deleteEntry } from '@/lib/storage';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<GuestbookResponse>
) {
  // Enable CORS for the API
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === 'GET') {
      // Get all guestbook entries
      const entries = getAllEntries();
      res.status(200).json({ success: true, data: entries });
    } else if (req.method === 'POST') {
      // Add a new guestbook entry
      const { name, message } = req.body;

      // Validation
      if (!name || !message) {
        res.status(400).json({ 
          success: false, 
          error: 'Name and message are required' 
        });
        return;
      }

      if (name.length > 100) {
        res.status(400).json({ 
          success: false, 
          error: 'Name must be 100 characters or less' 
        });
        return;
      }

      if (message.length > 500) {
        res.status(400).json({ 
          success: false, 
          error: 'Message must be 500 characters or less' 
        });
        return;
      }

      const entry = addEntry(name.trim(), message.trim());
      res.status(201).json({ success: true, data: entry });
    } else if (req.method === 'DELETE') {
      // Delete a guestbook entry
      const { id } = req.body;

      if (!id) {
        res.status(400).json({ 
          success: false, 
          error: 'Entry ID is required' 
        });
        return;
      }

      const deleted = deleteEntry(id);
      if (deleted) {
        res.status(200).json({ success: true });
      } else {
        res.status(404).json({ 
          success: false, 
          error: 'Entry not found' 
        });
      }
    } else {
      res.status(405).json({ 
        success: false, 
        error: 'Method not allowed' 
      });
    }
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
}
