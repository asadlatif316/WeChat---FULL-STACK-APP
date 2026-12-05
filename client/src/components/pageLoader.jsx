import Knotty from './Knotty';
import KnotBrand from './KnotBrand';
function PageLoader() {
  return (
    <div role="status" className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background text-foreground">
      <Knotty floating className="w-48" />
      <KnotBrand />
      <p className="text-sm text-muted-foreground">Connecting you…</p>
      <div aria-hidden="true" className="flex gap-2">
        {[0, 1, 2].map(i => <span key={i} style={{ animationDelay: `${i * 150}ms` }} className="size-2 rounded-full bg-primary motion-safe:animate-pulse" />)}
      </div>
    </div>
  );
}
export default PageLoader;
