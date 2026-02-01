'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProductClient() {
  const product = {
    name: 'Convoyeur à bande – Série CB-H (300)',
    ref: 'CB-H-300-Lxxxx-INX-V-0.37',
    subtitle: 'Convoyeur modulaire industrialisable pour lignes de production.',
    images: [
      'https://i.imgur.com/1RGz0kz.png',
      'https://i.imgur.com/iayCkoT.png',
      'https://i.imgur.com/TVBrvFA.png',
    ],
    specs: [
      ['Largeur utile bande', '300 mm (±100 mm sur demande)'],
      ['Longueur', '2 à 4 m (autres sur demande)'],
      ['Charge', 'jusqu’à 60 kg (cartons / bacs), selon configuration'],
      ['Vitesse', '5 à 30 m/min (option variateur)'],
      ['Motorisation', 'Moteur simple ou moteur + variateur (VFD)'],
      ['Structure', 'Acier peint / Galvanisé / Inox 304 / Inox 316L'],
    ],
    materials: [
      ['Industrie sèche', 'Acier peint + bande PVC/PU + visserie zinguée'],
      ['Humide', 'Acier galvanisé + bande PU + visserie inox A2'],
      ['Agroalimentaire', 'Inox 304 + bande PU alimentaire + visserie inox A2'],
      [
        'Lavage intensif',
        'Inox 316L + bande PU alimentaire + visserie inox A4',
      ],
    ],
    options: [
      'Guides latéraux réglables',
      'Roulettes et freinage',
      'Lame à sabre (transfert petits produits)',
      'Capotage & protections',
      'Capteurs (présence produit, bourrage, fin de course)',
      'Coffret électrique IP65 (sur demande)',
    ],
  };

  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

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
              href="/"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              ← Retour accueil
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

      <section className="mx-auto max-w-screen-2xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-slate-700">{product.subtitle}</p>
            <div className="mt-4 text-sm text-slate-700">
              <span className="text-slate-500">Référence technique :</span>{' '}
              <span className="font-mono">{product.ref}</span>
            </div>

            {/* Gallery (click -> lightbox) */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {product.images.map((src, i) => {
                const alt = `AutomateZ CB-H-300 vue ${i + 1}`;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setOpen({ src, alt })}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                    aria-label="Agrandir l’image"
                  >
                    <img
                      src={src}
                      alt={alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
                      <span className="rounded-lg bg-white/90 px-3 py-1 text-xs font-medium text-slate-900 opacity-0 transition group-hover:opacity-100">
                        Cliquer pour agrandir
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Caractéristiques</h2>
            <div className="mt-4 grid gap-2 text-sm text-slate-700">
              {product.specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-start justify-between gap-4 border-t border-slate-200 pt-2"
                >
                  <span className="text-slate-500">{k}</span>
                  <span className="text-right">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-semibold">Télécharger</div>
              <p className="mt-1 text-sm text-slate-600">
                Fiche technique PDF (bientôt)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">
              Matériaux selon environnement
            </h2>
            <div className="mt-4 grid gap-2 text-sm text-slate-700">
              {product.materials.map(([k, v]) => (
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

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Options</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
              {product.options.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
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

            <input type="hidden" name="product" value={product.ref} />
            <input
              type="hidden"
              name="page"
              value="Fiche produit /produits/cb-h-300"
            />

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

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[999] bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="mx-auto flex h-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full">
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute -top-10 right-0 rounded-lg bg-white/90 px-3 py-1 text-sm font-medium text-slate-900 hover:bg-white"
              >
                Fermer ✕
              </button>

              <img
                src={open.src}
                alt={open.alt}
                className="max-h-[80vh] w-full rounded-2xl bg-white object-contain"
              />

              <div className="mt-3 flex justify-end gap-2">
                <a
                  href={open.src}
                  download
                  className="rounded-xl bg-white/90 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-white"
                >
                  Télécharger
                </a>
                <a
                  href={open.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-white/15"
                >
                  Ouvrir dans un onglet
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
