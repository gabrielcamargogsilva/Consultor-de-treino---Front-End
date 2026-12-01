import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import SheetStates from './components/SheetStates';
import WorkoutForm from './components/WorkoutForm';
import WorkoutResult from './components/WorkoutResult';
import { useWorkoutGenerator } from './hooks/useWorkoutGenerator';

// Página principal. A CTA da dieta e o rodapé entram na Parte 8.
export default function App() {
  const { status, plan, values, generate, reset } = useWorkoutGenerator();
  const hasPlan = status === 'success' && Boolean(plan);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <Header />

      <main className="mx-auto max-w-[1152px] px-4 pb-20 pt-4 lg:px-8 lg:pt-6">
        <Hero />

        <HowItWorks />

        <section
          id="montar-ficha"
          aria-labelledby="montar-ficha-titulo"
          className="mt-12 lg:mt-16"
        >
          <div className="flex flex-wrap items-start gap-8 lg:gap-12">
            <div className="w-full lg:w-[416px] lg:shrink-0">
              <h2
                id="montar-ficha-titulo"
                className="display mb-6 text-[32px] lg:text-[40px]"
              >
                Conte como você treina
              </h2>
              <WorkoutForm
                onSubmit={generate}
                busy={status === 'loading'}
              />
            </div>

            <div className="min-w-0 w-full flex-[999_1_520px]">
              {hasPlan ? (
                <WorkoutResult plan={plan} values={values} onReset={reset} />
              ) : (
                <SheetStates status={status} onRetry={() => generate(values)} />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
