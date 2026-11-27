import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Special Student Offers & Flash Deals',
  description:
    'Shop discounted school book bundles, flash sale stationery deals, CR book packs, and student electronics offers at AZIP.lk Sri Lanka.',
  alternates: {
    canonical: '/offers',
  },
};

export default function OffersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
