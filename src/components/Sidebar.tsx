"use client";
import React from 'react';
import { useRouter, usePathname } from 'next/navigation';

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const navigationItems = [
    { path: '/saree-order', label: 'My Orders' },
    { path: '/saree-adress', label: 'My Address' },
    { path: '/recent-invoice', label: 'Invoices' },
    { path: '/return-request', label: 'Return requests' },
    // { path: '/return-request2', label: 'Return requests2' },
    { path: '/coupon', label: 'Coupon' },
  ];

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <aside className="w-full lg:w-64 bg-white border-r border-gray-200">
      <nav className="p-3 space-y-1">
        {navigationItems.map((item) => (
          <button
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
              isActive(item.path)
                ? 'text-gray-900 bg-amber-50'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;