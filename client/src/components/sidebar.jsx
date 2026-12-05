import {
  Sidebar,
  SidebarMenuButton,
  SidebarMenu,
  SidebarMenuItem,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  Avatar,
  AvatarImage,
  AvatarFallback,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui';
import KnotBrand from './KnotBrand';
import { navItems } from '@/utils/nav';
import { useChatStore } from '@/store/useChatStore';
import { CgProfile } from 'react-icons/cg';
import { useAuthStore } from '@/store/useAuthStore';

const AppSidebar = () => {
  const { activeTab, setActiveTab } = useChatStore();
  const { user } = useAuthStore();
  return (
    <Sidebar
      collapsible='icon'
      variant='sidebar'
      className='bg-sidebar border-sidebar-border'
    >
      <SidebarHeader className='flex items-center justify-center py-5 mb-4'>
        <div className='h-12 w-12 bg-transparent flex items-center justify-center rounded'>
          <KnotBrand compact />
        </div>
      </SidebarHeader>
      <SidebarContent className='pt-1'>
        <SidebarMenu className='items-center gap-3'>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.id} className='flex justify-center'>
              <SidebarMenuButton
                isActive={activeTab === item.id}
                tooltip={item.tooltip}
                className='group-data-[collapsible=icon]:size-12! [&_svg]:size-5! justify-center items-center rounded-2xl text-muted-foreground hover:text-foreground data-[active=true]:bg-primary/20 data-[active=true]:text-[var(--brand-lavender)]'
                onClick={() => setActiveTab(item.id)}
              >
                {item.icon}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className='items-center border-t border-sidebar-border py-4'>
        <DropdownMenu>
          <DropdownMenuTrigger className='cursor-pointer'>
            <Avatar size='lg'>
              {user.profilePicture ? (
                <AvatarImage
                  src={user.profilePicture}
                  className='object-cover'
                />
              ) : (
                <AvatarFallback>
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              )}
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-40 items-center'>
            <DropdownMenuItem
              onClick={() => setActiveTab('myProfile')}
              className=' cursor-pointer'
            >
              <CgProfile />
              Profile
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
