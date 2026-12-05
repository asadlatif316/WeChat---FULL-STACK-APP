import AppSidebar from './sidebar';
import { SidebarInset, SidebarProvider } from './ui';
import { TooltipProvider } from './ui/tooltip';
const SidebarProviderUI = ({children}) => {
  return (
    <TooltipProvider>
      <SidebarProvider
        className='h-full min-h-0! overflow-hidden'
        defaultOpen={false}
        style={{
          '--sidebar-width-icon': '4rem',
        }}
      >
        <div className='hidden md:contents'><AppSidebar /></div>
        <SidebarInset className='bg-chat-bg m-0! rounded-none! min-h-0 h-full overflow-hidden'>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
};

export default SidebarProviderUI;
