'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitFeedback, type FormState } from './actions';

// Separate component so useFormStatus can detect the parent <form> submission
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? 'Sending...' : 'Submit Feedback'}
    </button>
  );
}

const initialState: FormState = { status: 'idle', message: '' };

export default function FeedbackForm() {
  // useActionState wires the Server Action to this Client Component.
  // state  → the return value from submitFeedback (FormState)
  // action → pass this to the form's action prop (replaces onSubmit + fetch POST)
  const [state, action] = useActionState(submitFeedback, initialState);

  return (
    <form action={action} className="space-y-4">
      {/* Name field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your name"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Message field */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Your feedback..."
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Status message — success or error */}
      {state.status === 'success' && (
        <p className="text-sm text-green-600 font-medium">{state.message}</p>
      )}
      {state.status === 'error' && (
        <p className="text-sm text-red-600 font-medium">{state.message}</p>
      )}

      <SubmitButton />
    </form>
  );
}
