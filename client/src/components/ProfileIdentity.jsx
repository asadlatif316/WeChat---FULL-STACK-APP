import { Avatar, AvatarImage, AvatarFallback, Dialog, DialogTrigger, DialogContent, DialogTitle } from './ui';

export default function ProfileIdentity({ person, status }) {
  const portrait = (
    <Avatar className="size-28 border-4 border-card shadow-[0_0_32px_#8b5cf640]">
      <AvatarImage src={person.profilePicture} className="object-cover" />
      <AvatarFallback className="bg-accent text-3xl font-semibold text-[var(--brand-lavender)]">{person.name?.charAt(0).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-background/50 text-center">
      <div aria-hidden="true" className="h-24 bg-[radial-gradient(ellipse_at_25%_0%,#6742ab_0%,transparent_75%),radial-gradient(ellipse_at_100%_100%,#24566b_0%,transparent_75%)] bg-secondary" />
      <div className="relative -mt-14 flex flex-col items-center px-4 pb-6">
        {person.profilePicture ? <Dialog>
          <DialogTrigger asChild><button type="button" aria-label="View profile picture" className="rounded-full">{portrait}</button></DialogTrigger>
          <DialogContent className="border-0 bg-transparent p-0 sm:max-w-fit">
            <DialogTitle className="sr-only">Profile picture</DialogTitle>
            <img src={person.profilePicture} alt={person.name} className="max-h-[85vh] max-w-[85vw] rounded-2xl object-contain" />
          </DialogContent>
        </Dialog> : portrait}
        <h2 className="mt-4 max-w-full break-words text-xl font-bold capitalize">{person.name}</h2>
        {status && <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground"><span className={`size-2 rounded-full ${status === 'Online' ? 'bg-[var(--brand-aqua)]' : 'bg-muted-foreground'}`} />{status}</p>}
        {person.about && <p className="mt-3 max-w-full whitespace-pre-wrap break-words text-sm text-muted-foreground">{person.about}</p>}
      </div>
    </div>
  );
}
