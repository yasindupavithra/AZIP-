import type { Metadata } from 'next';
import { INITIAL_CATALOG_PRODUCTS, resolveProductBySlugOrId } from '@/lib/catalog';
import { SITE_URL } from '@/lib/seo';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = resolveProductBySlugOrId(slug, INITIAL_CATALOG_PRODUCTS);

  if (!product) {
    return {
      title: 'Product Details',
      alternates: {
        canonical: `/products/${encodeURIComponent(slug)}`,
      },
    };
  }

  const imageUrl = product.images?.[0]?.url || '/azip-logo.png';

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | AZIP.lk`,
      description: product.description,
      url: `${SITE_URL}/products/${product.slug}`,
      images: [
        {
          url: imageUrl,
          alt: product.name,
        },
      ],
    },
  };
}

export default function ProductDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
