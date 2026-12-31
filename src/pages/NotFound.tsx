import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found · ${profile.name}`;
    return () => {
      document.title = `${profile.name} · ${profile.title}`;
    };
  }, []);
  return (
    <section className="container flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">
        Page not <span className="text-accent-ink">found</span>
      </h1>
      <p className="mt-4 text-muted">The page you are looking for does not exist or has moved.</p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-on-accent"
      >
        Back to home
      </Link>
    </section>
  );
}
