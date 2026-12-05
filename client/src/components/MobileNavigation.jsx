import { navItems } from '@/utils/nav';
import { useChatStore } from '@/store/useChatStore';
import { IoPersonCircleOutline } from 'react-icons/io5';

export default function MobileNavigation() {
  const { activeTab, setActiveTab } = useChatStore();
  const items = [...navItems.filter(item => item.id !== 'groups'), { id: 'myProfile', title: 'Profile', icon: <IoPersonCircleOutline className="size-7" /> }];
  return (
    <nav aria-label="Mobile navigation" className="md:hidden flex shrink-0 border-t border-border bg-card pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      {items.map(item => {
        const active = activeTab === item.id || (item.id === 'myProfile' && activeTab === 'editProfile');
        return <button type="button" key={item.id} aria-current={active ? 'page' : undefined} onClick={() => setActiveTab(item.id)} className={`knot-tap flex flex-1 flex-col items-center gap-1 text-xs ${active ? 'text-[var(--brand-lavender)] font-semibold' : 'text-muted-foreground'}`}>
          <span className={`flex h-9 w-16 items-center justify-center rounded-full ${active ? 'bg-primary/20' : ''}`}>{item.icon}</span>
          {item.id === 'users' ? 'Contacts' : item.title}
        </button>;
      })}
    </nav>
  );
}
