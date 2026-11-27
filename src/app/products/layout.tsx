import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All School Books, Stationery & Electronics',
  description:
    'Browse all school textbooks, Atlas CR exercise books, writing stationery, art supplies, geometry sets, Casio calculators, and electronics at AZIP.lk with islandwide delivery across Sri Lanka.',
  alternates: {
    canonical: '/products',
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
