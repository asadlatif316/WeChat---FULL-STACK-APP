import Knotty from './Knotty';
const NoChatPlaceholder = () => {
  return (
    <div className='knot-enter bg-card rounded-2xl border flex flex-col justify-center items-center h-full text-center p-6 gap-3'>
      <Knotty floating className='w-56 max-w-full' />
      <div>
        <h3 className='font-semibold text-xl text-foreground mb-2'>
          Conversations, connected.
        </h3>
        <p className='max-w-sm text-sm text-muted-foreground'>
          Choose a conversation to continue chatting, or find a contact to start something new.
        </p>
      </div>
    </div>
  );
};

export default NoChatPlaceholder;
