import { Icon } from './ui/Icon';

const NAV_LINKS = [
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Montar ficha', href: '#montar-ficha' },
  {
    label: 'Dieta personalizada',
    href: 'https://front-receita.vercel.app/',
    external: true,
  },
];

/** Cabeçalho principal com marca e navegação. */
export default function Header() {
  return (
    <header className="mx-auto flex max-w-[1152px] items-center justify-between px-4 pt-5 pb-2 lg:px-8 lg:pt-7">
      <a
        href="#topo"
        id="topo"
        className="inline-flex min-h-11 items-center gap-2.5 rounded-control text-ink"
      >
        <span
          aria-hidden="true"
          className="flex size-6 items-center justify-center rounded-[6px] bg-accent text-canvas"
        >
          <Icon name="halter" className="size-3.5" strokeWidth={2.2} />
        </span>
        <span className="display text-[26px] leading-none">TreinAI</span>
      </a>

      <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
        {NAV_LINKS.map(({ label, href, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex min-h-11 items-center rounded-control text-[15px] font-medium text-muted transition-colors duration-150 hover:text-ink"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
