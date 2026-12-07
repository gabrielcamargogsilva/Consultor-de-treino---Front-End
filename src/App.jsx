import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import SheetStates from './components/SheetStates';
import WorkoutForm from './components/WorkoutForm';
import WorkoutResult from './components/WorkoutResult';
import { useWorkoutGenerator } from './hooks/useWorkoutGenerator';
import { getMotionDuration } from './lib/motion';

// Página principal do TreinAI.
export default function App() {
  const { status, plan, values, generate, reset } = useWorkoutGenerator();
  const hasPlan = status === 'success' && Boolean(plan);
  const isIntroHidden = status === 'loading' || hasPlan;
  const previousIntroHidden = useRef(isIntroHidden);
  const heroElements = useRef([]);
  const barbellElements = useRef([]);
  const heroSection = useRef(null);
  const formSection = useRef(null);
  const howItWorksSection = useRef(null);
  const resultColumn = useRef(null);
  const scrollProxy = useRef({ y: 0 });
  const scrollTween = useRef(null);

  const animateScrollTo = (target, onComplete, offset = 0) => {
    const duration = getMotionDuration(0.75);
    const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

    scrollTween.current?.kill();
    if (!duration) {
      window.scrollTo(0, targetY);
      onComplete?.();
      return;
    }

    scrollProxy.current.y = window.scrollY;
    scrollTween.current = gsap.to(scrollProxy.current, {
      y: targetY,
      duration,
      ease: 'power2.inOut',
      overwrite: 'auto',
      onUpdate: () => window.scrollTo(0, scrollProxy.current.y),
      onComplete,
    });
  };

  const handleInPageNavigation = (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href^="#"]');
    const duration = getMotionDuration(0.75);
    if (
      !link ||
      !duration ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    animateScrollTo(target, () => {
      if (window.location.hash !== link.hash) {
        window.history.pushState(null, '', link.hash);
      }
    });
  };

  const animateGenerationStart = () => {
    const hiddenElements = [
      ...heroElements.current,
      formSection.current,
      howItWorksSection.current,
    ].filter(Boolean);
    const duration = getMotionDuration(0.3);

    gsap.to(hiddenElements, {
      autoAlpha: 0,
      x: -18,
      duration,
      ease: 'power2.out',
      overwrite: 'auto',
      onComplete: () => gsap.set(hiddenElements, { display: 'none' }),
    });
    gsap.to(barbellElements.current.filter(Boolean), {
      rotationY: '+=360',
      transformPerspective: 900,
      transformOrigin: 'center center',
      duration: getMotionDuration(1.1),
      ease: 'power2.inOut',
      overwrite: 'auto',
    });
  };

  const handleGenerate = (values) => {
    if (!isIntroHidden) {
      previousIntroHidden.current = true;
      animateGenerationStart();
      if (heroSection.current) animateScrollTo(heroSection.current);
    }
    return generate(values);
  };

  useLayoutEffect(() => {
    if (previousIntroHidden.current === isIntroHidden) return;
    previousIntroHidden.current = isIntroHidden;

    const hiddenElements = [
      ...heroElements.current,
      formSection.current,
      howItWorksSection.current,
    ].filter(Boolean);
    const duration = getMotionDuration(0.3);

    if (isIntroHidden) {
      animateGenerationStart();
      return undefined;
    }

    gsap.set(hiddenElements, {
      clearProps: 'display',
      autoAlpha: 0,
      x: -18,
    });
    gsap.to(hiddenElements, {
      autoAlpha: 1,
      x: 0,
      duration,
      ease: 'power2.out',
      overwrite: 'auto',
      clearProps: 'opacity,visibility,transform',
    });
    gsap.to(barbellElements.current.filter(Boolean), {
      rotationY: 0,
      transformPerspective: 900,
      transformOrigin: 'center center',
      duration: getMotionDuration(0.35),
      ease: 'power2.out',
      overwrite: 'auto',
      clearProps: 'transform',
    });

    if (status === 'error' && resultColumn.current) {
      animateScrollTo(resultColumn.current, undefined, 24);
    }
    return undefined;
  }, [isIntroHidden, status]);

  return (
    <div
      className="flex min-h-dvh flex-col bg-canvas text-ink"
      onClick={handleInPageNavigation}
    >
      <Header />

      <main className="mx-auto w-full max-w-[1152px] flex-1 px-4 pb-16 pt-4 lg:px-8 lg:pb-20 lg:pt-6">
        <Hero
          sectionRef={heroSection}
          hiddenElements={heroElements}
          barbellElements={barbellElements}
          ariaHidden={isIntroHidden}
          status={status}
        />

        <HowItWorks sectionRef={howItWorksSection} />

        <section
          id="montar-ficha"
          aria-labelledby="montar-ficha-titulo"
          className="mt-12 lg:mt-16"
        >
          <div ref={formSection} className="w-full">
            <h2
              id="montar-ficha-titulo"
              className="display mb-6 text-[32px] lg:text-[40px]"
            >
              Conte como você treina
            </h2>
            <WorkoutForm
              onSubmit={handleGenerate}
              busy={status === 'loading'}
            />
          </div>

          {hasPlan && <WorkoutResult plan={plan} values={values} onReset={reset} />}
          {status === 'loading' && <SheetStates status={status} />}
          {status === 'error' && (
            <div ref={resultColumn} className="mt-8">
              <SheetStates status={status} onRetry={() => handleGenerate(values)} />
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
