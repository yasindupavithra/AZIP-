import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact AZIP.lk – Kandy & Islandwide Support',
  description:
    'Contact AZIP.lk (AZip Store) on Peradeniya Road, Kandy for school booklists, bulk stationery orders, WhatsApp ordering, and delivery support across Sri Lanka.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
