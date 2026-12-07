const STEPS = [
  {
    number: 1,
    title: 'Responda 3 perguntas',
    description:
      'Escolha objetivo, nível de experiência e os equipamentos que você tem disponíveis.',
  },
  {
    number: 2,
    title: 'Receba sua ficha',
    description:
      'A IA organiza os treinos com exercícios, séries, repetições e tempo de descanso.',
  },
  {
    number: 3,
    title: 'Salve em PDF',
    description:
      'Baixe sua ficha pronta para levar para a academia ou consultar no celular.',
  },
];

/** Seção explicativa em três passos. */
export default function HowItWorks({ sectionRef }) {
  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="mt-12 lg:mt-16"
    >
      <h2
        id="como-funciona-titulo"
        className="display text-[26px] lg:text-[30px]"
      >
        Como funciona
      </h2>

      <div className="mt-5 flex flex-wrap gap-4">
        {STEPS.map(({ number, title, description }) => (
          <article
            key={number}
            className="min-w-full flex-1 rounded-[20px] border border-line bg-surface p-5 sm:min-w-[280px] lg:p-6"
          >
            <span
              aria-hidden="true"
              className="display flex size-9 items-center justify-center rounded-[10px] bg-accent text-lg text-on-accent tabular-nums lg:size-10"
            >
              {number}
            </span>
            <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
            <p className="mt-1.5 max-w-[68ch] text-[14px] leading-relaxed text-muted">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
