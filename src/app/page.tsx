'use client';
import { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Home as HomeIcon, LifeBuoy, Settings as SettingsIcon } from 'lucide-react';

import InventoryPage from '@/components/inventory-page';
import SettingsPage from '@/components/settings-page';
import { SumanLogo } from '@/components/SumanLogo';

type Page = 'inventory' | 'support' | 'settings';

function SupportPage() {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-2xl font-bold mb-4">Support</h1>
            <p>For support, please contact us at rs552188@gmail.com or by phone at +14378186613.</p>
        </div>
    )
}

export default function HomePage() {
  const [activePage, setActivePage] = useState<Page>('inventory');

  const renderPage = () => {
    switch (activePage) {
      case 'inventory':
        return <InventoryPage />;
      case 'support':
        return <SupportPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <InventoryPage />;
    }
  };

  return (
    <>
      <Sidebar>
        <SidebarHeader>
            <SumanLogo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActivePage('inventory')}
                isActive={activePage === 'inventory'}
                tooltip="Inventory"
              >
                <HomeIcon />
                <span>Inventory</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActivePage('support')}
                isActive={activePage === 'support'}
                tooltip="Support"
              >
                <LifeBuoy />
                <span>Support</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActivePage('settings')}
                isActive={activePage === 'settings'}
                tooltip="Settings"
              >
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-start gap-4 border-b p-2 md:hidden">
          <SidebarTrigger />
        </header>
        <div className="flex-1 overflow-auto">{renderPage()}</div>
      </SidebarInset>
    </>
  );
}
