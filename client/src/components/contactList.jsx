import { useChatStore } from '@/store/useChatStore';
import { useEffect } from 'react';
import UserLoadingSkeleton from './userLoadingSkeleton';
import { Avatar, AvatarFallback, AvatarBadge, AvatarImage } from './ui';
import { useAuthStore } from '@/store/useAuthStore';
const ContactList = () => {
  const { onlineUsers } = useAuthStore();
  const {
    allContacts,
    isUserLoading,
    getContacts,
    setSelectedUser,
    selectedUser,
    chats,
    setSelectedConversation,
    setActiveTab,
  } = useChatStore();
  useEffect(() => {
    getContacts();
  }, [getContacts]);
  if (isUserLoading) return <UserLoadingSkeleton />;

  return (
    <>
      {allContacts.map((contact) => {
        return (
          <div
            key={contact._id}
            className={`flex items-center ${selectedUser?._id === contact._id && 'bg-primary/15 border-r-2'} cursor-pointer rounded-xl px-3 py-3 gap-3 border-primary hover:bg-accent/60 transition-colors duration-300`}
            onClick={() => {
              const found = chats.find((chat) =>
                chat.participants.some((c) => c._id === contact._id),
              );
              if (found) {
                setSelectedConversation(found);
                setActiveTab('chats');
              } else {
                setSelectedUser(contact);
              }
            }}
          >
            <Avatar size='lg'>
              <AvatarImage
                src={contact.profilePicture}
                className='object-cover'
              />
              <AvatarFallback className='capitalize'>
                {contact.name.charAt(0)}
              </AvatarFallback>
              <AvatarBadge
                className={
                  onlineUsers.includes(contact._id)
                    ? 'bg-primary'
                    : 'bg-muted-foreground'
                }
              />
            </Avatar>
            <div className='flex-1 min-w-0'>
              <h4 className='capitalize font-semibold text-sm text-foreground truncate'>
                {contact.name}
              </h4>
              {contact.about && (
                <p className='text-muted-foreground text-sm line-clamp-1'>
                  {contact.about}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ContactList;
