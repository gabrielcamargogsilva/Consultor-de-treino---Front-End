import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WorkoutForm from './components/WorkoutForm';
import { Button } from './components/ui/Button';
import { useWorkoutGenerator } from './hooks/useWorkoutGenerator';

// Página principal. A ficha gerada e os estados da folha chegam nas Partes 6 e 7;
// aqui o sucesso só confirma que o plano chegou do back-end.
export default function App() {
  const { status, values, generate } = useWorkoutGenerator();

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

            <div className="min-w-0 flex-[999_1_520px]">
              <p role="status" className="text-sm text-muted empty:hidden">
                {status === 'success' && 'Ficha gerada. A exibição chega na próxima etapa.'}
              </p>

              {status === 'error' && (
                <div role="alert" className="rounded-xl bg-danger-bg p-5 text-danger">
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
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
