import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow flex items-center justify-center py-16">
        <div className="text-center px-4">
          <div className="text-6xl mb-6">📜</div>
          <h1 className="font-display text-3xl text-archival-navy mb-4">
            Ancestor Not Found
          </h1>
          <p className="text-sepia-600 max-w-md mx-auto mb-8">
            The ancestor you&apos;re looking for hasn&apos;t been documented yet, 
            or may have been lost to the mists of time.
          </p>
          <Link href="/" className="btn-archival inline-block rounded">
            Return to Family Tree
          </Link>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
