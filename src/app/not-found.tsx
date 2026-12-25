import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F6F1EA] px-5 pt-20">
      <div className="text-center max-w-md">
        <p className="ember-eyebrow text-[#B86A35] mb-3">Page Not Found</p>
        <h1 className="font-display text-6xl font-medium mb-4 text-[#1F1A17] tabular-nums">404</h1>
        <p className="text-base text-[#635851] mb-8">
          We couldn&apos;t find the page you were looking for. Let&apos;s return to the dining room.
        </p>
        <Link href="/" className="ember-btn-primary">
          <Home size={16} aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
