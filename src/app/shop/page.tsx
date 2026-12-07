import type { Metadata } from 'next';
import { ShopView } from '@/components/product/ShopView';
import { ClosingBand } from '@/components/sections/ClosingBand';
import { Button } from '@/components/ui/Button';
import { categories } from '@/data/categories';

export const metadata: Metadata = { title: 'Shop' };

type Props = { searchParams: Promise<{ category?: string }> };

// /shop?category=living-room opens the page already filtered
export default async function ShopPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const initial = categories.some((c) => c.slug === category) ? category! : 'all';
  return (
    <>
      <ShopView key={initial} initialCategory={initial} />
      <ClosingBand
        title={<>looking for <span className="light">something specific?</span></>}
        text="Every piece is one of one, so stock changes weekly. Tell us what you're after and we'll keep an eye out."
      >
        <Button href="/contact">Request a piece</Button>
        <Button href="/sold" variant="outline">View sold archive</Button>
      </ClosingBand>
    </>
  );
}
