import { useChatStore } from '@/store/useChatStore';
import {
  MessageInput,
  MessageLoadingSkeleton,
  NoChatHistoryPlaceHolder,
  ProfileHeader,
} from '.';
import { useAuthStore } from '@/store/useAuthStore';
import { useEffect, useRef } from 'react';

import Scroller from './messageScrollerProvider';

const ChatContainer = () => {
  const messageEndRef = useRef(null);
  const {
    messages,
    selectedConversation,
    getMessagesByUserId,
    isMessagesLoading,
    selectedUser,
    emitMessageRead,
  } = useChatStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (selectedConversation?._id || selectedUser?._id) {
      getMessagesByUserId();
      emitMessageRead();
    }
  }, [selectedConversation?._id, selectedUser?._id, getMessagesByUserId]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const person = selectedConversation
    ? selectedConversation.participants.find((p) => p._id !== user?._id)
    : selectedUser;
  return (
    <div className='knot-enter flex flex-col flex-1 min-h-0 min-w-0 overflow-hidden h-full bg-card md:rounded-2xl md:border border-border'>
      <ProfileHeader />
      <div className='flex-1 min-h-0 overflow-hidden bg-chat-bg/70'>
        {messages.length > 0 && !isMessagesLoading ? (
          <Scroller messages={messages} receiver={person} />
        ) : isMessagesLoading ? (
          <MessageLoadingSkeleton />
        ) : (
          <NoChatHistoryPlaceHolder user={person} />
        )}
      </div>
      <MessageInput />
    </div>
  );
};

export default ChatContainer;
