import { CardForm } from "@/components/CardForm";

export default function NewCardPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black">New Card</h1>
        <p className="mt-2 text-slate-400">This form writes to the real `/api/cards` route.</p>
        <div className="mt-8">
          <CardForm />
        </div>
      </div>
    </main>
  );
}
