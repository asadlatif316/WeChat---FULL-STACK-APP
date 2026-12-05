import { useAuthStore } from '@/store/useAuthStore';
import { useChatStore } from '@/store/useChatStore';
import { Avatar, AvatarFallback, AvatarImage } from './ui';
import { useEffect, useState } from 'react';
import { IoArrowBack } from 'react-icons/io5';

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
      className='flex shrink-0 items-center gap-3 border-b px-3 py-3 md:px-0 md:pb-4'
    >
      <button type='button' aria-label='Back to conversations' className='md:hidden flex size-11 shrink-0 items-center justify-center rounded-full text-foreground' onClick={() => setSelectedConversation(null)}><IoArrowBack className='size-6' /></button>
      <button type='button' className='flex min-w-0 flex-1 items-center gap-3 text-left' onClick={() => setShowProfile(true)}>
      <Avatar size='lg'>
        <AvatarImage src={person.profilePicture} className='object-cover' />
        <AvatarFallback className='capitalize'>
          {person.name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className=''>
        <h3 className='capitalize font-semibold text-foreground'>
          {person.name}
        </h3>
        {showHint ? (
          <p className='text-xs text-muted-foreground'>Click here for more info</p>
        ) : isTyping ? (
          <p className='text-primary text-xs'>Typing...</p>
        ) : (
          <p className='text-primary text-xs'>
            {onlineUsers.includes(person._id) ? 'online' : 'offline'}
          </p>
        )}
      </div>
      </button>
    </div>
  );
};

export default ProfileHeader;
