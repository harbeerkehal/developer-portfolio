
import {
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
} from 'react';

import type { ReactNode } from 'react';

import {
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import gsap from 'gsap';

import Home from './pages/Home';

const ProjectDetails = lazy(
  () => import('./pages/ProjectDetails')
);

interface PageTransitionProps {
  children: ReactNode;
}

function PageTransition({ children }: PageTransitionProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !pageRef.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        pageRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        }
      );
    }, pageRef);

    return () => context.revert();

  }, []);

  return (
    <div
      ref={pageRef}
      className="page-transition"
    >
      {children}
    </div>
  );
}

function App() {
  const location = useLocation();

  return (
    <Suspense
      fallback={
        <div
          role="status"
          style={{
            minHeight: '100vh',
            backgroundColor: 'var(--color-dark)',
            color: 'var(--color-text-light)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          Loading...
        </div>
      }
    >
      <PageTransition key={location.pathname}>

        <Routes location={location}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/projects/:projectId"
            element={<ProjectDetails />}
          />

        </Routes>

      </PageTransition>
    </Suspense>
  );
}

export default App;
