import { useAuthStore } from '@/store/useAuthStore';
import { useChatStore } from '@/store/useChatStore';
import { Avatar, AvatarFallback, AvatarImage } from './ui';
import { useEffect, useState } from 'react';

const ProfileHeader = () => {
  const {
    selectedConversation,
    setSelectedConversation,
    selectedUser,
    isTyping,
    setShowProfile,
  } = useChatStore();
  const { user, onlineUsers } = useAuthStore();
  const person = selectedConversation
    ? selectedConversation.participants.find((p) => p._id !== user._id)
    : selectedUser;
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (!selectedConversation) return;
    setShowHint(true);
    const t = setTimeout(() => setShowHint(false), 3500);
    return () => clearTimeout(t);
  }, [selectedConversation?._id]);

  useEffect(() => {
    const handleESCKey = (event) => {
      if (event.key === 'Escape') {
        setSelectedConversation(null);
      }
    };

    window.addEventListener('keydown', handleESCKey);

    return () => window.removeEventListener('keydown', handleESCKey);
  }, [setSelectedConversation]);

  return (
    <div
      className='flex shrink-0 items-center gap-3 px-5 py-4 border-b border-border cursor-pointer hover:bg-accent/20 transition-colors'
      onClick={() => setShowProfile(true)}
    >
      <Avatar size='lg'>
        <AvatarImage src={person.profilePicture} className='object-cover' />
        <AvatarFallback className='capitalize'>
          {person.name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className='min-w-0 flex-1'>
        <h3 className='capitalize font-semibold text-foreground truncate'>
          {person.name}
        </h3>
        {showHint ? (
          <p className='text-xs text-muted-foreground'>Click here for more info</p>
        ) : isTyping ? (
          <p className='text-[var(--brand-lavender)] text-xs'>Typing...</p>
        ) : (
          <p className='text-primary text-xs'>
            {onlineUsers.includes(person._id) ? 'Online' : 'Offline'}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;
