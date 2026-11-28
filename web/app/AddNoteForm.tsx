'use client';

import { useActionState, useEffect, useRef } from 'react';
import { addNoteAction, type ActionState } from './actions';

const initialState: ActionState = {
  error: null,
  success: false,
};

export default function AddNoteForm() {
  const [state, formAction, isPending] = useActionState(addNoteAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="mb-8 bg-white p-5 rounded-xl shadow-sm border border-gray-200">
      <label htmlFor="note-text" className="block text-sm font-medium text-gray-700 mb-2">
        Write a new note
      </label>
      <textarea
        id="note-text"
        name="text"
        rows={3}
        placeholder="What's on your mind? (Max 500 characters)"
        disabled={isPending}
        className="w-full rounded-lg border border-gray-300 p-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
      />

      {state.error && (
        <p className="mt-2 text-sm text-red-600 font-medium" role="alert">
          {state.error}
        </p>
      )}

      <div className="mt-3 flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isPending ? 'Saving...' : 'Add Note'}
        </button>
      </div>
    </form>
  );
}

