import { Button } from './ui/Button';

/** Bloco de chamada para o gerador de dieta personalizada em nova aba. */
export default function DietCta() {
  return (
    <section
      aria-labelledby="dieta-titulo"
      className="mt-12 rounded-sheet bg-ink p-6 text-canvas sm:p-8 lg:mt-16"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="dieta-titulo" className="display text-[24px] lg:text-[30px]">
            Ainda não tem uma dieta para acompanhar?
          </h2>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-canvas/80">
            Monte um plano alimentar personalizado para combinar com os seus objetivos e sua rotina de treinos.
          </p>
        </div>

        <Button
          href="https://front-receita.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          variant="inverse"
          className="w-full shrink-0 sm:w-auto"
        >
          Quero minha dieta personalizada
        </Button>
      </div>
    </section>
  );
}
