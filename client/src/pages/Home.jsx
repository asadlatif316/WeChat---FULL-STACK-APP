import {
  ChatContainer, ChatList, ContactList, EditProfile, MyProfile,
  NoChatPlaceholder, PartnerProfile,
} from '@/components';
import { Input } from '@/components/ui';
import { useChatStore } from '@/store/useChatStore';
import { IoSearch, IoPersonCircleOutline } from 'react-icons/io5';
import { useEffect, useState } from 'react';
import SidebarProviderUI from '@/components/sidebarProvider';
import { navItems } from '@/utils/nav';

const Home = () => {
  const { subscribeToMessage, unSubscribeToMessage, showProfile, activeTab,
    selectedConversation, selectedUser, setActiveTab, setSelectedConversation } = useChatStore();
  const [query, setQuery] = useState('');
  const hasChat = Boolean(selectedConversation || selectedUser);
  const isProfile = activeTab === 'myProfile' || activeTab === 'editProfile';
  useEffect(() => {
    subscribeToMessage();
    return () => unSubscribeToMessage();
  }, [subscribeToMessage, unSubscribeToMessage]);
  useEffect(() => { setQuery(''); }, [activeTab]);
  return (
    <section className='knot-shell h-dvh overflow-hidden flex text-foreground'>
      <SidebarProviderUI>
        <div className='flex h-full min-h-0 w-full overflow-hidden md:gap-4 md:p-4'>
          <aside className={`min-h-0 min-w-0 flex-col bg-card md:w-80 md:shrink-0 md:rounded-xl md:border ${hasChat ? 'hidden md:flex' : 'flex w-full'}`}>
            {!isProfile && (
              <header className='shrink-0 px-4 pt-5 pb-3'>
                <div className='mb-4 flex items-center justify-between'>
                  <h2 className='text-2xl font-semibold'>{activeTab === 'chats' ? 'Chats' : activeTab === 'users' ? 'Contacts' : 'Groups'}</h2>
                  <span className='md:hidden text-sm font-semibold text-primary'>Knot</span>
                </div>
                <div className='relative'>
                  <IoSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground' />
                  <Input aria-label='Search conversations or contacts' placeholder='Search' className='h-11 pl-9 text-base rounded-xl' value={query} onChange={e => setQuery(e.target.value)} />
                </div>
              </header>
            )}
            <div className='min-h-0 flex-1 overflow-y-auto px-2 py-2'>
              {activeTab === 'chats' ? <ChatList query={query} /> :
                activeTab === 'users' ? <ContactList query={query} /> :
                activeTab === 'myProfile' ? <MyProfile /> :
                activeTab === 'editProfile' ? <EditProfile /> : <p className='p-6 text-center text-muted-foreground'>Groups are not available yet.</p>}
            </div>
            <nav aria-label='Mobile navigation' className='md:hidden flex shrink-0 border-t bg-card pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]'>
              {[...navItems.filter(item => item.id !== 'groups'), { id: 'myProfile', title: 'Profile', icon: <IoPersonCircleOutline className='size-7' /> }].map(item => (
                <button key={item.id} type='button' aria-current={(activeTab === item.id || (item.id === 'myProfile' && isProfile)) ? 'page' : undefined}
                  className={`flex flex-1 flex-col items-center gap-1 py-2 text-xs ${(activeTab === item.id || (item.id === 'myProfile' && isProfile)) ? 'text-primary font-semibold' : 'text-muted-foreground'}`}
                  onClick={() => { setSelectedConversation(null); setActiveTab(item.id); }}>
                  {item.icon}{item.id === 'users' ? 'Contacts' : item.title}
                </button>
              ))}
            </nav>
          </aside>
          <main className={`min-w-0 min-h-0 flex-1 flex-col ${hasChat && !showProfile ? 'flex' : 'hidden'} ${showProfile ? 'lg:flex' : 'md:flex'}`}>
            {hasChat ? <ChatContainer /> : <NoChatPlaceholder />}
          </main>
          {hasChat && showProfile && <PartnerProfile />}
        </div>
      </SidebarProviderUI>
    </section>
  );
};
export default Home;
