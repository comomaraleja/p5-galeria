// Íconos de Iconify (akar-icons), copiados como SVG para no depender de la API.

type Props = { className?: string };

export function ArrowLeft({ className = "size-[1.1em]" }: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m11 5l-7 7l7 7m-7-7h16" />
    </svg>
  );
}

export function ArrowRight({ className = "size-[1.1em]" }: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12h16m-7-7l7 7l-7 7" />
    </svg>
  );
}
