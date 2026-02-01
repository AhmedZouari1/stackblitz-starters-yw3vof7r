// app/page.tsx
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

const products = [
  {
    id: 'cb-h-300',
    name: 'Convoyeur à bande – Série CB-H',
    ref: 'CB-H-300-Lxxxx-INX-V-0.37',
    short: 'Convoyeur modulaire industrialisable pour lignes de production.',
    tags: ['Agro', 'Cosmétique', 'Logistique', 'Industrie légère'],
    img: 'https://i.imgur.com/QwgpTtP.png',
    specs: [
      ['Largeur utile', '200–400 mm'],
      ['Longueur', '2–4 m (autres sur demande)'],
      ['Vitesse', 'Option variateur (VFD)'],
      ['Structure', 'Acier / Galva / Inox'],
    ],
  },
];

const sectors = [
  { title: 'Agroalimentaire', desc: 'Hygiène, inox, nettoyage facilité' },
  { title: 'Cosmétique', desc: 'Cadence stable, intégration simple' },
  { title: 'Logistique', desc: 'Cartons, bacs, flux internes' },
  { title: 'Industrie', desc: 'Assemblage, transfert inter-postes' },
];

const HERO_BG = 'https://i.imgur.com/TiR2uZ7.png';

export default async function Page() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  // Mapping DB -> format UI
  const productsDb = (data ?? []).map((p: any) => ({
    id: p.id ?? 'no-id',
    pdf_url: p.pdf_url ?? '',
    name: p.name ?? 'Produit',
    ref: p.ref ?? '',
    short: p.short ?? '',
    tags: Array.isArray(p.tags) ? p.tags : [],
    img:
      (Array.isArray(p.images) ? p.images[0] : null) ??
      'https://via.placeholder.com/800x600?text=Produit',
    specs: Array.isArray(p.specs) ? p.specs : [],
  }));

  // Fallback : DB si dispo, sinon tableau local
  const productsUi = productsDb.length > 0 ? productsDb : products;
  const heroProduct = productsUi[0];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-2 px-6 py-2 text-xs text-slate-600">
          <div>📍 Tunisie — Intégration sur site</div>
          <div className="flex flex-wrap gap-3">
            <span>📧 contact@automatez.tn</span>
            <span>📞 +216 XX XXX XXX</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-6 py-4">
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

          <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
            <a className="hover:text-slate-950" href="#produits">
              Produits
            </a>
            <a className="hover:text-slate-950" href="#services">
              Services
            </a>
            <a className="hover:text-slate-950" href="#contact">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Demander un devis
          </a>
        </div>
      </header>

      {/* Hero with background image */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt="Convoyeurs industriels AutomateZ"
            className="h-full w-full object-cover object-[center_55%] scale-[1.05]"
          />
          <div className="absolute inset-0 bg-white/75" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/80 to-slate-50" />
        </div>

        <div className="relative mx-auto max-w-screen-2xl px-6 pb-10 pt-14">
          <div className="grid gap-8 md:grid-cols-[1.15fr_.85fr]">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Convoyeurs industriels{' '}
                <span className="text-emerald-700">sur mesure</span>
                <br /> pour lignes de production
              </h1>

              <p className="mt-4 max-w-xl text-slate-700">
                AutomateZ conçoit et intègre des solutions de convoyage adaptées
                aux exigences de production, d’hygiène et de performance — avec
                un accompagnement complet : étude, intégration, mise en service
                et maintenance.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#produits"
                  className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Voir le produit
                </a>
                <a
                  href="#contact"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                  Demander un devis
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  ['2–4 m', 'Longueur standard'],
                  ['200–400 mm', 'Largeur utile'],
                  ['VFD option', 'Vitesse réglable'],
                ].map(([a, b]) => (
                  <div
                    key={a}
                    className="rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur"
                  >
                    <div className="text-lg font-semibold">{a}</div>
                    <div className="text-xs text-slate-600">{b}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {heroProduct.tags.map((t: string) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs text-slate-700 backdrop-blur"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 text-sm text-slate-700">
                <span className="text-slate-500">Référence technique :</span>{' '}
                <span className="font-mono">{heroProduct.ref}</span>
              </div>

              {error && (
                <div className="mt-3 text-xs text-red-700">
                  Erreur DB: {error.message}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 backdrop-blur">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <img
                  src={heroProduct.img}
                  alt={heroProduct.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 text-sm text-slate-700">
                Convoyeur à bande — motorisation avec ou sans variateur
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="mx-auto max-w-screen-2xl px-6 pb-12 pt-10">
        <div className="grid gap-4 md:grid-cols-4">
          {sectors.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="font-semibold">{s.title}</div>
              <div className="mt-2 text-sm text-slate-600">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="produits" className="mx-auto max-w-screen-2xl px-6 pb-14">
        <div>
          <h2 className="text-2xl font-semibold">Produits</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Une gamme qui s’élargira progressivement. Aujourd’hui : 1 modèle
            industrialisable.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {productsUi.map((p: any) => (
            <div
              key={p.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex gap-4">
                <div className="h-24 w-32 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-lg font-semibold">{p.name}</div>
                  <div className="mt-1 text-sm text-slate-600">{p.short}</div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {(p.tags ?? []).map((t: string) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-2 text-sm text-slate-700">
                    {(p.specs ?? []).map(([k, v]: [string, string]) => (
                      <div
                        key={k}
                        className="flex items-start justify-between gap-4 border-t border-slate-200 pt-2"
                      >
                        <span className="text-slate-500">{k}</span>
                        <span className="text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`/produits/${p.id}`}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Voir la fiche
                </Link>

                <a
                  href="#contact"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                >
                  Demander un devis
                </a>

                {p.pdf_url ? (
                  <a
                    href={p.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                  >
                    Télécharger la fiche technique (PDF)
                  </a>
                ) : (
                  <span className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-500">
                    Fiche technique bientôt
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-screen-2xl px-6 pb-14">
        <h2 className="text-2xl font-semibold">Intégration & services</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          AutomateZ ne se limite pas à la fourniture de convoyeurs : nous
          accompagnons l’intégration complète.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            ['Étude', 'Implantation, interfaces, relevés'],
            ['Adaptation', 'Rétrofit et intégration sur lignes existantes'],
            ['Mise en service', 'Installation, réglages, essais'],
            ['Maintenance', 'Préventif, correctif, pièces & support'],
          ].map(([t, d]) => (
            <div
              key={t}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="font-semibold">{t}</div>
              <div className="mt-2 text-sm text-slate-600">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-screen-2xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-[1fr_.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="mt-2 text-sm text-slate-600">
              Décris ton besoin (produit transporté, longueur, largeur, vitesse,
              environnement).
            </p>

            <form
              action="https://formspree.io/f/xgokwzbr"
              method="POST"
              target="_blank"
              className="mt-6 grid gap-3"
            >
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
              <textarea
                name="message"
                required
                className="min-h-[120px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Votre besoin : produit transporté, longueur, largeur, vitesse, environnement..."
              />

              <input type="hidden" name="page" value="Accueil" />

              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700"
              >
                Envoyer
              </button>

              <p className="text-xs text-slate-500">
                Réponse sous 24–48h ouvrées. Ou écris-nous :
                contact@automatez.tn
              </p>
            </form>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Coordonnées</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <div>
                <b>Email :</b> contact@automatez.tn
              </div>
              <div>
                <b>Tél :</b> +216 XX XXX XXX
              </div>
              <div>
                <b>Adresse :</b> Zone industrielle, Tunisie
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-semibold">Évolutif</div>
              <div className="mt-1 text-sm text-slate-600">
                Ajout de nouveaux convoyeurs = ajout d’une ligne dans la liste
                des produits.
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-6 text-sm text-slate-500">
          <div>© {new Date().getFullYear()} AutomateZ — Tunisie</div>
          <div>Caractéristiques non contractuelles — sujettes à évolution</div>
        </div>
      </footer>
    </main>
  );
}
