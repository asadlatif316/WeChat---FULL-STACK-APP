import Knotty from './Knotty';
import { Button } from './ui';

const noChatHistoryPlaceHolder = ({ user }) => {
  return (
    <div className='bg-transparent flex my-auto flex-col justify-center items-center h-full text-center p-6  space-y-2'>
      <Knotty className='w-36 max-w-full' />
      <div>
        <h3 className='font-semibold text-lg text-muted-foreground mb-2'>
          Start a conversation with{' '}
          <span className='capitalize'>{user.name}</span>
        </h3>
        <p className='max-w-md '>
          Every conversation starts with a hello.
        </p>
      </div>
      <div className='flex justify-center gap-2 flex-wrap'>
        <Button>👋 Say Hello</Button>
        <Button>🤝 How are you?</Button>
        <Button>📅 Meet up soon?</Button>
      </div>
    </div>
  );
};

export default noChatHistoryPlaceHolder;
