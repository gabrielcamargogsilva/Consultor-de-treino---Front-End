import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WorkoutForm from './components/WorkoutForm';
import WorkoutResult from './components/WorkoutResult';
import { Button } from './components/ui/Button';
import { useWorkoutGenerator } from './hooks/useWorkoutGenerator';
import { cn } from './lib/cn';

// Página principal. Os estados da folha (vazio, esqueleto e erro) chegam na Parte 7.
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
          <div className={cn(hasPlan && 'flex flex-wrap items-start gap-8 lg:gap-12')}>
            <div className={cn('w-full', hasPlan && 'lg:w-[416px] lg:shrink-0')}>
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

            {hasPlan && (
              <div className="min-w-0 w-full flex-[999_1_520px]">
                <WorkoutResult plan={plan} values={values} onReset={reset} />
              </div>
            )}
          </div>

          {status === 'error' && (
            <div role="alert" className="mt-6 rounded-xl bg-danger-bg p-5 text-danger">
              <p className="font-semibold">Não foi possível gerar sua ficha.</p>
              <p className="mt-1 text-sm">
                O servidor pode estar ocupado ou sua conexão caiu. Tente de novo.
              </p>
              <Button
                variant="secondary"
                className="mt-4"
                onClick={() => generate(values)}
              >
                Tentar de novo
              </Button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
