import { Button } from './ui/Button';

const EXERCISE_CHIPS = ['4 séries', '8 a 10 reps', '90 s'];

function WorkoutStatus({ status, className }) {
  const isLoading = status === 'loading';

  return (
    <div role="status" className={className}>
      <p className="text-[13px] text-muted">
        {isLoading ? 'Preparando seu treino' : 'Treino personalizado'}
      </p>
      <p className="display mt-0.5 text-[18px] leading-tight">
        {isLoading ? 'Organizando seus exercícios…' : 'Sua ficha está pronta'}
      </p>
    </div>
  );
}

function BarbellIllustration({ motionRef }) {
  return (
    <svg
      ref={motionRef}
      aria-hidden="true"
      viewBox="0 0 440 280"
      fill="none"
      className="h-auto w-full select-none"
    >
      {/* Círculos concêntricos com a cor de contraste do tema. */}
      <circle cx="220" cy="140" r="126" stroke="var(--on-accent)" strokeOpacity="0.16" strokeWidth="1.5" />
      <circle cx="220" cy="140" r="92" stroke="var(--on-accent)" strokeOpacity="0.16" strokeWidth="1.5" />
      <circle cx="220" cy="140" r="58" stroke="var(--on-accent)" strokeOpacity="0.16" strokeWidth="1.5" />

      {/* Barra horizontal */}
      <rect x="26" y="135" width="388" height="10" rx="5" fill="var(--canvas)" fillOpacity="0.9" />

      {/* Anilhas à esquerda em opacidades decrescentes */}
      <rect x="64" y="96" width="14" height="88" rx="4" fill="var(--canvas)" fillOpacity="0.35" />
      <rect x="84" y="80" width="16" height="120" rx="5" fill="var(--canvas)" fillOpacity="0.6" />
      <rect x="106" y="64" width="20" height="152" rx="6" fill="var(--canvas)" fillOpacity="0.9" />

      {/* Anilhas à direita em opacidades decrescentes */}
      <rect x="314" y="64" width="20" height="152" rx="6" fill="var(--canvas)" fillOpacity="0.9" />
      <rect x="340" y="80" width="16" height="120" rx="5" fill="var(--canvas)" fillOpacity="0.6" />
      <rect x="362" y="96" width="14" height="88" rx="4" fill="var(--canvas)" fillOpacity="0.35" />
    </svg>
  );
}

/** Seção de abertura com chamada principal e prévia visual da ficha. */
export default function Hero({ hiddenElements, barbellElements, ariaHidden, status }) {
  return (
    <section
      aria-label={ariaHidden ? 'Status do treino' : undefined}
      aria-labelledby={ariaHidden ? undefined : 'hero-titulo'}
      className="rounded-[24px] bg-accent p-5 text-canvas sm:p-8 lg:rounded-[32px] lg:p-14"
    >
      {ariaHidden && (
        <h1 id="hero-status-title" className="sr-only">
          {status === 'loading' ? 'Preparando sua ficha de treino' : 'Sua ficha está pronta'}
        </h1>
      )}
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10">
        <div
          ref={(element) => { hiddenElements.current[0] = element; }}
          aria-hidden={ariaHidden}
        >
          <h1
            id="hero-titulo"
            className="display text-[42px] leading-[0.98] lg:text-[68px]"
          >
            Monte sua ficha de treino
          </h1>
          <p className="mt-4 max-w-[36ch] text-[17px] leading-snug text-canvas/85 lg:mt-5 lg:text-[19px]">
            Escolha objetivo, nível e equipamentos. Receba uma ficha organizada para o seu ritmo.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:gap-5">
            <Button
              href="#montar-ficha"
              variant="inverse"
              size="lg"
              className="h-[50px] w-full rounded-[14px] sm:h-[52px] sm:w-auto"
            >
              Montar minha ficha
            </Button>
            <a
              href="#como-funciona"
              className="inline-flex min-h-11 items-center justify-center rounded-control text-[15px] font-medium text-canvas/90 underline underline-offset-4 transition-colors duration-150 hover:text-canvas sm:justify-start"
            >
              Ver como funciona
            </a>
          </div>
        </div>

        {/* Cartão resumido no celular */}
        <div className="flex items-center justify-between gap-3 rounded-[18px] bg-surface p-4 text-ink shadow-sheet lg:hidden">
          {ariaHidden ? (
            <WorkoutStatus status={status} className="min-w-0 flex-1" />
          ) : (
            <div
              ref={(element) => { hiddenElements.current[1] = element; }}
              aria-hidden={ariaHidden}
            >
              <p className="text-[13px] text-muted">Treino A</p>
              <p className="display mt-0.5 text-[22px]">Peito e tríceps</p>
            </div>
          )}
          <div className="w-28 shrink-0">
            <BarbellIllustration
              motionRef={(element) => { barbellElements.current[0] = element; }}
            />
          </div>
        </div>

        {/* Ilustração e cartões sobrepostos no desktop */}
        <div className="relative hidden min-h-[296px] lg:col-start-2 lg:block">
          <BarbellIllustration
            motionRef={(element) => { barbellElements.current[1] = element; }}
          />

          {ariaHidden ? (
            <WorkoutStatus
              status={status}
              className="absolute bottom-1 left-0 rounded-[18px] bg-surface px-5 py-4 text-ink shadow-sheet"
            />
          ) : (
            <div
              ref={(element) => { hiddenElements.current[2] = element; }}
              aria-hidden={ariaHidden}
            >
              <div className="absolute right-0 top-1 rounded-[18px] bg-surface px-5 py-4 text-ink shadow-sheet">
                <p className="text-[13px] text-muted">Treino A</p>
                <p className="display mt-0.5 text-[22px]">Peito e tríceps</p>
              </div>

              <div className="absolute bottom-1 left-0 rounded-[18px] bg-surface px-5 py-4 text-ink shadow-sheet">
                <p className="text-[15px] font-semibold">Supino reto com barra</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {EXERCISE_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-accent/12 px-2.5 py-1 text-xs font-medium text-accent-strong tabular-nums"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
