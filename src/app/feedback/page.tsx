// Server Component — renders the page shell on the server.
// The form itself is a Client Component (needs useActionState + useFormStatus).
import FeedbackForm from './FeedbackForm';

export default function FeedbackPage() {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Exercise 3: Server Actions + Forms</h1>
      <p className="text-sm text-gray-400 mb-6">
        No fetch POST. No API route. The action runs directly on the server.
      </p>
      <FeedbackForm />
      <div className="mt-8 p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-500">
        <p><strong>AEM Analogy:</strong></p>
        <p>Server Action = AEM POST servlet — handles form submission on the server.</p>
        <p>revalidatePath = AEM Replication Agent firing after content update.</p>
      </div>
    </main>
  );
}
