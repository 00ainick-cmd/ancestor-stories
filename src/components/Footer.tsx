'use client';

export default function Footer() {
  return (
    <footer className="bg-archival-brown text-parchment/60 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-display tracking-wide mb-2">
            Ancestor Stories
          </p>
          <p className="text-xs text-parchment/40">
            Bringing documentary-quality storytelling to family history
          </p>
          <div className="mt-4 pt-4 border-t border-parchment/10">
            <p className="text-xs italic text-parchment/30">
              &ldquo;The past is never dead. It&apos;s not even past.&rdquo; — William Faulkner
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
