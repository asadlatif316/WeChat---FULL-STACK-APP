import AppSidebar from './sidebar';
import { SidebarInset, SidebarProvider } from './ui';
import { TooltipProvider } from './ui/tooltip';
const SidebarProviderUI = ({children}) => {
  return (
    <TooltipProvider>
      <SidebarProvider
        defaultOpen={false}
        className='h-full min-h-0! overflow-hidden'
        style={{
          '--sidebar-width-icon': '4.75rem',
        }}
      >
        <AppSidebar />
        <SidebarInset className='bg-chat-bg m-0! rounded-none! min-h-0 min-w-0 overflow-hidden'>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
};

export default SidebarProviderUI;
