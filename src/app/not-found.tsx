import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <PageHero label="404" size="lg" lines={['this piece', <span className="light" key="l">has moved on.</span>]}>
      <div className="actions" style={{ marginTop: 48, marginBottom: 80 }}>
        <Button href="/shop">Shop available pieces</Button>
        <Button href="/" variant="outline">Back home</Button>
      </div>
    </PageHero>
  );
}
