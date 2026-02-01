import Link from 'next/link';
import { supabase } from '@/lib/supabase';

type PageProps = {
  params: { id: string };
};

export default async function ProductPage({ params }: PageProps) {
  const id = params.id;

  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  // Gestion simple si produit introuvable
  if (error || !product) {
    return (
      <main className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-screen-2xl px-6 py-10">
          <Link
            href="/#produits"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
          >
            ← Retour aux produits
          </Link>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-semibold">Produit introuvable</h1>
            <p className="mt-2 text-slate-600">
              Aucun produit trouvé pour l’ID :{' '}
              <span className="font-mono">{id}</span>
            </p>
            {error?.message && (
              <p className="mt-2 text-sm text-red-700">
                Erreur: {error.message}
              </p>
            )}
          </div>
        </div>
      </main>
    );
  }

  // Normalisation des champs (sécurité)
  const images: string[] = Array.isArray(product.images) ? product.images : [];
  const tags: string[] = Array.isArray(product.tags) ? product.tags : [];
  const specs: [string, string][] = Array.isArray(product.specs)
    ? product.specs
    : [];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs text-slate-600 lg:px-10">
          <div>📍 Tunisie — Intégration sur site</div>
          <div className="flex flex-wrap gap-3">
            <span>📧 contact@automatez.tn</span>
            <span>📞 +216 XX XXX XXX</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600/10 ring-1 ring-emerald-600/25 font-bold">
              <span className="text-emerald-700">A</span>
              <span className="text-slate-900">Z</span>
            </div>
            <div className="leading-tight">
              <div className="text-base font-semibold tracking-tight">
                AutomateZ
              </div>
              <div className="text-xs text-slate-600">
                Solutions de convoyage & automatisation — Tunisie
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/#produits"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              ← Retour aux produits
            </Link>
            <a
              href="#contact"
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Demander un devis
            </a>
          </div>
        </div>
      </header>

      {/* Contenu */}
      <section className="mx-auto max-w-screen-2xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {product.name}
            </h1>
            {product.short && (
              <p className="mt-2 text-slate-700">{product.short}</p>
            )}

            <div className="mt-4 text-sm text-slate-700">
              <span className="text-slate-500">Référence technique :</span>{' '}
              <span className="font-mono">{product.ref}</span>
            </div>

            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {/* Galerie images */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {(images.length
                ? images
                : ['https://via.placeholder.com/800x600?text=Image']
              ).map((src, i) => (
                <a
                  key={i}
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={src}
                    alt={`${product.name} — vue ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
                    <span className="rounded-lg bg-white/90 px-3 py-1 text-xs font-medium text-slate-900 opacity-0 transition group-hover:opacity-100">
                      Cliquer pour agrandir
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Caractéristiques */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Caractéristiques</h2>

            {specs.length > 0 ? (
              <div className="mt-4 grid gap-2 text-sm text-slate-700">
                {specs.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-start justify-between gap-4 border-t border-slate-200 pt-2"
                  >
                    <span className="text-slate-500">{k}</span>
                    <span className="text-right">{v}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-600">
                Caractéristiques à compléter dans Supabase (champ{' '}
                <span className="font-mono">specs</span>).
              </p>
            )}

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-semibold">Télécharger</div>

              {product.pdf_url ? (
                <a
                  href={product.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                >
                  Télécharger la fiche technique (PDF)
                </a>
              ) : (
                <p className="mt-1 text-sm text-slate-600">
                  Fiche technique PDF (bientôt)
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Contact */}
        <section
          id="contact"
          className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">Demander un devis</h2>
          <p className="mt-2 text-sm text-slate-600">
            Décris ton besoin (produit transporté, longueur, largeur, vitesse,
            environnement).
          </p>

          <form
            action="https://formspree.io/f/xgokwzbr"
            method="POST"
            className="mt-5"
          >
            <div className="grid gap-3 md:grid-cols-3">
              <input
                name="name"
                required
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Nom / Société"
              />
              <input
                name="email"
                type="email"
                required
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Email"
              />
              <input
                name="phone"
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Téléphone (optionnel)"
              />
            </div>

            <textarea
              name="message"
              required
              className="mt-3 min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
              placeholder="Votre message… (ex: cartons 10 kg, L=2.5 m, largeur 300, vitesse 12 m/min, environnement agro)"
            />

            {/* Infos produit */}
            <input type="hidden" name="product" value={product.ref ?? id} />
            <input type="hidden" name="page" value={`/produits/${id}`} />

            <button
              type="submit"
              className="mt-3 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Envoyer
            </button>

            <p className="mt-2 text-xs text-slate-500">
              Réponse sous 24–48h ouvrées. Ou écris-nous : contact@automatez.tn
            </p>
          </form>
        </section>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-6 text-sm text-slate-500 lg:px-10">
          <div>© {new Date().getFullYear()} AutomateZ — Tunisie</div>
          <div>Caractéristiques non contractuelles — sujettes à évolution</div>
        </div>
      </footer>
    </main>
  );
}
