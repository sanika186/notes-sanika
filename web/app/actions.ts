'use server';

import { revalidatePath } from 'next/cache';

const API_URL = process.env.API_URL || 'http://localhost:4000';

export type ActionState = {
  error: string | null;
  success?: boolean;
};

export async function addNoteAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const text = (formData.get('text') as string) || '';

  try {
    const res = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!res.ok) {
      let errorMessage = 'Failed to add note';
      try {
        const data = await res.json();
        errorMessage = data.error || data.message || errorMessage;
      } catch {
        const textErr = await res.text();
        if (textErr) errorMessage = textErr;
      }
      return { error: errorMessage };
    }

    revalidatePath('/');
    return { error: null, success: true };
  } catch {
    return { error: 'Cannot reach the API server. Make sure it is running on port 4000.' };
  }
}

export async function deleteNoteAction(id: number) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: 'DELETE',
    });

    if (res.ok || res.status === 204 || res.status === 404) {
      revalidatePath('/');
    }
  } catch (error) {
    console.error('Failed to delete note:', error);
  }
}

export async function togglePinAction(id: number) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}/pin`, {
      method: 'PATCH',
    });

    if (res.ok) {
      revalidatePath('/');
    }
  } catch (error) {
    console.error('Failed to pin note:', error);
  }
}

