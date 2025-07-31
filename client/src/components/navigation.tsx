import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Coins, Menu } from 'lucide-react';

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/admin', label: 'Admin' }
  ];

  const NavLink = ({ path, label, onClick }: { path: string; label: string; onClick?: () => void }) => {
    const isActive = location === path;
    return (
      <Link href={path} onClick={onClick}>
        <span className={`px-3 py-2 text-sm font-medium transition-colors hover:text-blue-600 ${
          isActive ? 'text-blue-600' : 'text-gray-600'
        }`}>
          {label}
        </span>
      </Link>
    );
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Coins className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-xl font-bold text-gray-900">CryptoVault</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink key={item.path} path={item.path} label={item.label} />
            ))}
            <Button className="bg-blue-600 hover:bg-blue-700">
              Sign In
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col space-y-4 mt-6">
                  {navItems.map((item) => (
                    <NavLink 
                      key={item.path} 
                      path={item.path} 
                      label={item.label} 
                      onClick={() => setIsOpen(false)}
                    />
                  ))}
                  <Button className="bg-blue-600 hover:bg-blue-700 w-full mt-4">
                    Sign In
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
