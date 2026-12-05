import KnotBrand from './KnotBrand';
const NoChatPlaceholder = () => {
  return (
    <div className='bg-card rounded-2xl border flex flex-col justify-center items-center h-full text-center p-6 gap-5'>
      <div className='bg-accent w-20 h-20 rounded-full flex items-center justify-center'>
        <KnotBrand compact />
      </div>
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
