import Link from 'next/link';

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Admin</h1>
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            ← Retour site
          </Link>
        </div>

        <p className="mt-4 text-slate-600">
          (Étape suivante : connexion + gestion produits)
        </p>
      </div>
    </main>
  );
}
