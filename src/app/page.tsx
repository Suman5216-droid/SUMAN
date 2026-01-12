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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Page = 'inventory' | 'support' | 'settings';

function SupportPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Get in Touch</h1>
        <p className="text-lg text-muted-foreground mb-12">
          We're here to help. Whether you have a question about our services, need assistance with your account, or want to provide feedback, our team is ready to assist you.
        </p>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-full flex-shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Email Support</h3>
                <p className="text-muted-foreground">For general inquiries and support questions.</p>
                <a href="mailto:rs552188@gmail.com" className="text-primary font-medium hover:underline">
                  rs552188@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-full flex-shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Phone Support</h3>
                <p className="text-muted-foreground">Speak directly with a member of our team.</p>
                <a href="tel:+14378186613" className="text-primary font-medium hover:underline">
                  +1 (437) 818-6613
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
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
