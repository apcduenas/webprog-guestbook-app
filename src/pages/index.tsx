import { useState, useEffect } from 'react';
import Head from 'next/head';
import { GuestbookEntry } from '@/types/guestbook';

export default function Home() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const response = await fetch('/api/guestbook');
      const data = await response.json();
      if (data.success) {
        setEntries(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch entries:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/guestbook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, message }),
      });

      const data = await response.json();

      if (data.success) {
        setName('');
        setMessage('');
        fetchEntries();
      } else {
        setError(data.error || 'Failed to add entry');
      }
    } catch (err) {
      setError('Failed to add entry');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      <Head>
        <title>My Profile & Guestbook</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-gray-900">
        <div className="max-w-2xl mx-auto px-6 py-12">
          {/* Header */}
          <h1 className="text-5xl font-bold text-white mb-12">
            My Profile & Guestbook
          </h1>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="mb-12">
            <div className="space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full bg-gray-800 text-white px-4 py-2 border border-gray-700 focus:border-gray-500 focus:outline-none"
                required
                maxLength={100}
              />
              
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                className="w-full bg-gray-800 text-white px-4 py-2 border border-gray-700 focus:border-gray-500 focus:outline-none resize-none"
                rows={5}
                required
                maxLength={500}
              />

              {error && (
                <div className="text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 transition disabled:opacity-50"
              >
                {loading ? 'Signing...' : 'Sign Guestbook'}
              </button>
            </div>
          </form>

          {/* Entries Section */}
          <div className="border-t border-gray-700 pt-12">
            <h2 className="text-2xl font-bold text-white mb-8">
              Entries ({entries.length})
            </h2>

            {entries.length === 0 ? (
              <p className="text-gray-400">No entries yet. Be the first to sign!</p>
            ) : (
              <div className="space-y-8">
                {entries.map((entry) => (
                  <div key={entry.id} className="border-b border-gray-700 pb-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-white">
                        {entry.name}
                      </h3>
                      <span className="text-sm text-gray-400">
                        {formatDate(entry.timestamp)}
                      </span>
                    </div>
                    <p className="text-gray-300 whitespace-pre-wrap">
                      {entry.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
