import mark from '@/assets/knot-mark.svg';
export default function KnotBrand({ compact = false }) {
  return <span className="inline-flex items-center gap-2 text-foreground"><img src={mark} alt="" className="size-10 shrink-0" />{!compact && <span className="font-heading text-2xl font-bold tracking-tight">Knot</span>}<span className="sr-only">{compact ? 'Knot' : ''}</span></span>;
}
