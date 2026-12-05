import KnotBrand from './KnotBrand';
import mark from '@/assets/knot-mark.svg';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <section className="authBg min-h-dvh flex items-center justify-center p-4 sm:p-8 text-foreground">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-border bg-card/95 shadow-2xl lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 lg:py-16">
          <div className="mx-auto w-full max-w-sm">
            <KnotBrand />
            <div className="mt-10 mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--brand-lavender)]">Your space to connect</p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
              <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
        <aside className="relative hidden min-h-[620px] overflow-hidden border-l border-border bg-[#101022] lg:flex flex-col justify-between p-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,#472580_0%,transparent_50%),radial-gradient(ellipse_at_20%_90%,#16455d_0%,transparent_45%)]" />
          <div className="relative flex items-center justify-between text-xs text-muted-foreground"><span>KNOT / MESSAGING</span><span className="text-[var(--brand-lavender)]">01 — CONNECT</span></div>
          <div className="relative flex flex-col items-center gap-7 text-center">
            <div className="relative flex size-44 items-center justify-center rounded-[2.5rem] border border-[#8b5cf6]/40 bg-[#18142f] shadow-[0_0_80px_#8b5cf640]">
              <img src={mark} alt="" className="size-28" />
            </div>
            <div className="space-y-3">
              <div className="mx-auto w-fit -rotate-3 rounded-2xl rounded-bl-sm border border-border bg-secondary px-5 py-3 text-sm shadow-lg">Hey! Good to see you here.</div>
              <div className="mx-auto w-fit rotate-2 rounded-2xl rounded-br-sm bg-primary px-5 py-3 text-sm text-primary-foreground shadow-lg">Every connection starts somewhere.</div>
            </div>
          </div>
          <div className="relative">
            <h2 className="font-heading text-4xl font-bold leading-tight">Conversations,<br/><span className="text-[var(--brand-lavender)]">connected.</span></h2>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">A little closer, wherever life takes you.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
