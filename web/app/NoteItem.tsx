'use client';

import { useTransition } from 'react';
import { deleteNoteAction, togglePinAction } from './actions';

type Note = {
  id: number;
  text: string;
  is_pinned: boolean;
  created_at: string;
};

export default function NoteItem({ note }: { note: Note }) {
  const [isPending, startTransition] = useTransition();

  const handlePin = () => {
    startTransition(async () => {
      await togglePinAction(note.id);
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      await deleteNoteAction(note.id);
    });
  };

  return (
    <li
      className={`flex items-start justify-between gap-4 rounded-xl border p-5 shadow-sm transition ${
        note.is_pinned
          ? 'border-amber-300 bg-amber-50/70'
          : 'border-gray-200 bg-white'
      } ${isPending ? 'opacity-60' : ''}`}
    >
      <div className="min-w-0 flex-1">
        {note.is_pinned && (
          <span className="inline-block mb-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            📌 Pinned
          </span>
        )}
        <p className="text-gray-900 whitespace-pre-wrap break-words">{note.text}</p>
        <p className="mt-2 text-xs text-gray-400">
          {new Date(note.created_at).toLocaleString()}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handlePin}
          disabled={isPending}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
            note.is_pinned
              ? 'border-amber-300 bg-amber-100 text-amber-800 hover:bg-amber-200'
              : 'border-gray-200 text-gray-600 hover:bg-gray-100'
          }`}
        >
          {note.is_pinned ? 'Unpin' : 'Pin'}
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isPending}
          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
