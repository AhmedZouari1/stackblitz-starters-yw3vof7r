import type { Metadata } from 'next';
import ProductClient from './ProductClient';

export const metadata: Metadata = {
  title: 'Convoyeur à bande CB-H-300',
  description:
    'Convoyeur à bande Série CB-H (300) — caractéristiques, options, matériaux selon environnement. Demande de devis via AutomateZ (Tunisie).',
};

export default function ProductPage() {
  return <ProductClient />;
}
