import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About AZIP Store Sri Lanka',
  description:
    'Learn about AZIP.lk (AZip Store) – Sri Lanka’s trusted online educational bookstore and stationery supplier serving Kandy, Colombo, and all 25 districts.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
