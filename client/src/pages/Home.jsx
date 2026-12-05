import {
  ChatContainer,
  ChatList,
  ContactList,
  EditProfile,
  MyProfile,
  NoChatPlaceholder,
  PartnerProfile,
} from '@/components';
import { Input } from '@/components/ui';
import { useChatStore } from '@/store/useChatStore';
import { IoSearch } from 'react-icons/io5';
import { useEffect } from 'react';
import SidebarProviderUI from '@/components/sidebarProvider';
import MobileNavigation from '@/components/MobileNavigation';
import KnotBrand from '@/components/KnotBrand';

const Home = () => {
  const { subscribeToMessage, unSubscribeToMessage, showProfile } =
    useChatStore();
  useEffect(() => {
    subscribeToMessage();
    return () => unSubscribeToMessage();
  }, []);
  const { activeTab, selectedConversation, selectedUser } = useChatStore();
  const hasChat = Boolean(selectedConversation || selectedUser);
  const profileOpen = hasChat && showProfile;
  return (
    <section className='h-dvh overflow-hidden flex justify-center items-center text-card-foreground'>
      <div className='h-full bg-chat-bg w-full mx-auto overflow-hidden'>
        <div className='h-full w-full flex overflow-hidden'>
          <SidebarProviderUI>
            <div className='h-full min-h-0 w-full flex md:gap-3 md:p-3'>
              <div className={`w-full md:w-72 lg:w-80 shrink-0 min-h-0 flex-col md:rounded-2xl md:border bg-card overflow-hidden ${hasChat ? 'hidden md:flex' : 'flex'}`}>
                {activeTab !== 'myProfile' && activeTab !== 'editProfile' && (
                  <div className='px-5 pt-6 pb-4 shrink-0'>
                    <div className='md:hidden mb-5'><KnotBrand /></div>
                    <p className='hidden md:block text-[10px] uppercase tracking-widest text-[var(--brand-lavender)] mb-2'>Your workspace</p>
                    <h2 className='text-2xl font-bold mb-5'>
                      {activeTab === 'chats'
                        ? 'Chats'
                        : activeTab === 'users'
                          ? 'Contacts'
                          : 'Groups'}
                    </h2>
                    <div className='relative'>
                      <IoSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground' />
                      <Input placeholder='Search' aria-label='Search' className='h-11 rounded-xl pl-9 bg-background/60 text-sm' />
                    </div>
                  </div>
                )}
                <div className='min-h-0 flex-1 overflow-y-auto space-y-1 px-2 pb-3'>
                  {activeTab === 'chats' ? (
                    <ChatList />
                  ) : activeTab === 'users' ? (
                    <ContactList />
                  ) : activeTab === 'myProfile' ? (
                    <MyProfile />
                  ) : (
                    activeTab === 'editProfile' && <EditProfile />
                  )}
                </div>
                <MobileNavigation />
              </div>
              <div
                className={`flex-1 flex-col min-w-0 min-h-0 ${profileOpen ? 'hidden xl:flex' : hasChat ? 'flex' : 'hidden md:flex'}`}
              >
                {selectedConversation || selectedUser ? (
                  <ChatContainer />
                ) : (
                  <NoChatPlaceholder />
                )}
              </div>
              {profileOpen && <PartnerProfile />}
            </div>
          </SidebarProviderUI>
        </div>
      </div>
    </section>
  );
};

export default Home;
