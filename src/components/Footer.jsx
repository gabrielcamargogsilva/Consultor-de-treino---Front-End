/** Rodapé com autoria e aviso de responsabilidade sobre geração por IA. */
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1152px] flex-col gap-2 px-4 py-8 text-[13px] text-muted lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:text-[14px]">
        <p>Desenvolvido por Gabriel Camargo.</p>
        <p className="max-w-[68ch]">
          Esta ficha foi gerada com ajuda da IA Gemini, do Google. Consulte um profissional de educação física antes de começar.
        </p>
      </div>
    </footer>
  );
}
