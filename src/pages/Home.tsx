import { lazy, Suspense } from 'react';
import { Hero } from '../sections/Hero';

// Code-split: the hero ships in the main bundle, the remaining sections stream in right after.
const BelowFold = lazy(() => import('./HomeBelowFold'));

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
        <BelowFold />
      </Suspense>
    </>
  );
}
