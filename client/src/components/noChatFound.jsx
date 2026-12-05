import Knotty from './Knotty';
import { Button } from './ui';
import { useChatStore } from '@/store/useChatStore';

const NoChatFound = () => {
  const { setActiveTab } = useChatStore();
  return (
    <div className='flex flex-col items-center justify-center text-center py-10 space-y-2 text-muted-foreground'>
      <Knotty className='w-32' />
      <div>
        <h4 className='font-bold mb-1'>No chats yet</h4>
        <p className='px-6'>
          Start a new chat by selecting a contact from contact tab
        </p>
      </div>
      <Button onClick={() => setActiveTab('users')} size='lg'>
        Find contacts
      </Button>
    </div>
  );
};

export default NoChatFound;
