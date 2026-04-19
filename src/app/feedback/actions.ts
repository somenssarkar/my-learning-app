'use server';

import { revalidatePath } from 'next/cache';

export type FormState = {
  message: string;
  status: 'idle' | 'success' | 'error';
};

export async function submitFeedback(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get('name')?.toString().trim();
  const message = formData.get('message')?.toString().trim();

  // Server-side validation — this runs on the server, not in the browser
  if (!name || !message) {
    return { status: 'error', message: 'Both name and message are required.' };
  }

  // Simulate saving to a DB (replace with real DB call in Phase 1)
  console.log('SERVER: Feedback received →', { name, message });

  // Revalidate the page cache — same concept as AEM replication webhook
  revalidatePath('/feedback');

  return { status: 'success', message: `Thanks ${name}! Your feedback was received.` };
}
