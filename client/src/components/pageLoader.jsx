import Knotty from './Knotty';
import KnotBrand from './KnotBrand';

function PageLoader() {
  return (
    <main role="status" aria-live="polite" className="knot-splash relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6 text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,#392566_0%,transparent_52%),radial-gradient(ellipse_at_100%_100%,#16455d_0%,transparent_45%)]" />
      <div className="knot-splash-content flex flex-col items-center text-center">
        <Knotty floating className="w-64 max-w-full sm:w-72" />
        <div className="mt-1"><KnotBrand /></div>
        <p className="mt-3 text-sm tracking-wide text-muted-foreground">Conversations, connected.</p>
        <div aria-hidden="true" className="mt-10 h-1 w-32 overflow-hidden rounded-full bg-secondary">
          <div className="knot-splash-progress h-full w-1/3 rounded-full bg-[linear-gradient(90deg,#8B5CF6,#C9B6FF,#3DE7FF)]" />
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Connecting you…</p>
      </div>
      <p className="absolute bottom-8 text-[10px] uppercase tracking-widest text-muted-foreground">Knot / Messaging</p>
    </main>
  );
}
export default PageLoader;
