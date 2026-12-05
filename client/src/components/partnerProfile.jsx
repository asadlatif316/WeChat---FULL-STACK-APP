import { useChatStore } from '@/store/useChatStore';
import { useAuthStore } from '@/store/useAuthStore';
import { IoArrowBack, IoClose, IoMailOutline } from 'react-icons/io5';
import ProfileIdentity from './ProfileIdentity';

const PartnerProfile = () => {
  const { selectedConversation, selectedUser, setShowProfile } = useChatStore();
  const { user, onlineUsers } = useAuthStore();
  const person = selectedConversation ? selectedConversation.participants.find(p => p._id !== user._id) : selectedUser;
  if (!person) return null;
  return (
    <section className="knot-panel-enter flex h-full min-w-0 flex-1 shrink-0 flex-col overflow-hidden bg-card md:rounded-2xl md:border xl:w-80 xl:flex-none">
      <header className="flex shrink-0 items-center gap-3 border-b border-border p-4">
        <button type="button" aria-label="Close contact information" onClick={() => setShowProfile(false)} className="flex size-10 items-center justify-center rounded-xl bg-accent/60 hover:bg-accent"><IoArrowBack className="size-5 xl:hidden" /><IoClose className="hidden size-5 xl:block" /></button>
        <div><p className="text-[10px] uppercase tracking-widest text-[var(--brand-lavender)]">Connection</p><h2 className="text-lg font-semibold">Contact info</h2></div>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <ProfileIdentity person={person} status={onlineUsers?.includes(person._id) ? 'Online' : 'Offline'} />
        <h3 className="mb-3 mt-7 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Contact details</h3>
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-[var(--brand-lavender)]"><IoMailOutline className="size-5" /></span>
          <div className="min-w-0"><p className="text-xs text-muted-foreground">Email</p><p className="mt-1 break-all text-sm">{person.email}</p></div>
        </div>
      </div>
    </section>
  );
};
export default PartnerProfile;
