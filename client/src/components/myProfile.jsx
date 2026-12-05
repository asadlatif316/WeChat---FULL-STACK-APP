import { useAuthStore } from '@/store/useAuthStore';
import { useChatStore } from '@/store/useChatStore';
import { getProfileItems } from '@/utils/profileData';
import { IoChevronForward, IoMailOutline } from 'react-icons/io5';
import ProfileIdentity from './ProfileIdentity';

const MyProfile = () => {
  const { user, logout } = useAuthStore();
  const { setActiveTab } = useChatStore();
  const items = getProfileItems({ user, setActiveTab, logout });
  return (
    <section className="knot-enter px-3 py-5">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-[var(--brand-lavender)]">Your account</p>
      <h1 className="mb-5 text-2xl font-bold">My profile</h1>
      <ProfileIdentity person={user} />
      <h2 className="mb-3 mt-7 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Account details</h2>
      <div className="overflow-hidden rounded-2xl border border-border bg-background/40 divide-y divide-border">
        {items.map(item => {
          const content = <><span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.id === 'logout' ? 'bg-destructive/15 text-red-300' : 'bg-accent text-[var(--brand-lavender)]'}`}>{item.icon || <IoMailOutline className="size-5" />}</span><span className="min-w-0 flex-1 text-left"><span className={`block text-sm font-semibold ${item.id === 'logout' ? 'text-red-300' : 'text-foreground'}`}>{item.title}</span>{item.description && <span className="mt-1 block break-all text-xs text-muted-foreground">{item.description}</span>}</span>{item.onClick && <IoChevronForward className="size-4 shrink-0 text-muted-foreground" />}</>;
          return item.onClick ? <button type="button" key={item.id} onClick={item.onClick} className="flex w-full items-center gap-3 p-3 transition-colors hover:bg-accent/40">{content}</button> : <div key={item.id} className="flex items-center gap-3 p-3">{content}</div>;
        })}
      </div>
    </section>
  );
};
export default MyProfile;
