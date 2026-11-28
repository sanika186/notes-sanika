import { Suspense } from 'react';
import { connection } from 'next/server';
import AddNoteForm from './AddNoteForm';
import NoteItem from './NoteItem';

type Note = {
  id: number;
  text: string;
  is_pinned: boolean;
  created_at: string;
};

const API_URL = process.env.API_URL || 'http://localhost:4000';

async function NotesList() {
  await connection();

  let notes: Note[] = [];
  let apiError = false;

  try {
    const res = await fetch(`${API_URL}/notes`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      apiError = true;
    } else {
      notes = await res.json();
    }
  } catch {
    apiError = true;
  }

  if (apiError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
        <p className="font-semibold">Cannot reach the API</p>
        <p className="text-sm mt-1">
          Please make sure your Node.js server is running on port 4000.
        </p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-500">
        No notes yet. Add your first note above!
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">My Notes</h1>

        <AddNoteForm />

        <Suspense
          fallback={
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-400">
              Loading notes...
            </div>
          }
        >
          <NotesList />
        </Suspense>
      </div>
    </main>
  );
}
