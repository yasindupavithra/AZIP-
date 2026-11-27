import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions & Delivery Info',
  description:
    'Answers about AZIP.lk islandwide delivery fees, Cash on Delivery, 7-day returns, school booklist uploads, and Casio calculator warranties.',
  alternates: {
    canonical: '/faq',
  },
};

export default function FaqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
