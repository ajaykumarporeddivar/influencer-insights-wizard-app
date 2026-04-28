'use client';

import { clsx } from 'clsx';
import { Icon } from 'lucide-react';
import { cn } from '../ui';

interface AppHeaderProps {
  logo: string;
  navLinks: { label: string; href: string }[];
  demoBadge: boolean;
}

const AppHeader = ({ logo, navLinks, demoBadge }: AppHeaderProps) => {
  return (
    <header className="bg-white shadow-md p-4">
      <div className="container flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-lg font-bold mr-2">
            {logo}
          </h1>
          {demoBadge && (
            <span className="bg-accent text-white py-1 px-2 text-xs rounded-md">
              Demo Mode
            </span>
          )}
        </div>
        <nav>
          <ul className="flex items-center">
            {navLinks.map((link, index) => (
              <li key={index} className="ml-4">
                <a
                  href={link.href}
                  className={cn(
                    'text-sm',
                    {
                      'text-primary': link.href === window.location.pathname,
                    }
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className="bg-primary text-white py-2 px-4 rounded-md">
          <Icon name="menu" className="mr-2" />
          Menu
        </button>
      </div>
    </header>
  );
};

interface AppSidebarProps {
  items: { icon: React.ReactNode; label: string; href: string; active: boolean }[];
}

const AppSidebar = ({ items }: AppSidebarProps) => {
  return (
    <aside className="bg-white shadow-md p-4">
      <ul>
        {items.map((item, index) => (
          <li key={index} className="mb-2">
            <a
              href={item.href}
              className={cn(
                'flex items-center text-sm',
                {
                  'text-primary': item.active,
                }
              )}
            >
              {item.icon}
              <span className="ml-2">
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

interface DemoBannerProps {
  onDismiss: () => void;
}

const DemoBanner = ({ onDismiss }: DemoBannerProps) => {
  return (
    <div className="fixed top-0 left-0 right-0 bg-accent text-white p-2 text-center">
      🔐 Demo Mode — all data is illustrative. Connect your database to go live.
      <button
        onClick={onDismiss}
        className="bg-white text-accent py-1 px-2 text-xs rounded-md ml-2"
      >
        Dismiss
      </button>
    </div>
  );
};

export { AppHeader, AppSidebar, DemoBanner };