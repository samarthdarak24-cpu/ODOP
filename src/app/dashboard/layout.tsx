'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, User as UserIcon, ChevronLeft, ChevronRight,
  TrendingUp, Boxes, ShieldCheck, Mail, FileText, Search, Shield,
  Package, CheckCircle, BarChart3, Truck, Globe, Target, Map
} from 'lucide-react';
import { useSelector } from 'react-redux';

const farmerMenu = [
  { name: 'Dashboard', path: '/dashboard/farmer', icon: TrendingUp },
  { name: 'Products', path: '/dashboard/farmer/products', icon: Boxes },
  { name: 'AI Grading', path: '/dashboard/farmer/grading', icon: Target },
  { name: 'Buyer Recommendations', path: '/dashboard/farmer/buyers', icon: UserIcon },
  { name: 'Messages', path: '/dashboard/messages', icon: Mail },
  { name: 'Proposals', path: '/dashboard/proposals', icon: FileText },
  { name: 'Orders', path: '/dashboard/orders', icon: Package },
  { name: 'Contracts', path: '/dashboard/contracts', icon: FileText },
  { name: 'Blockchain', path: '/dashboard/blockchain', icon: ShieldCheck },
  { name: 'Reputation', path: '/dashboard/reputation', icon: CheckCircle },
  { name: 'Profile & KYC', path: '/dashboard/kyc', icon: Shield },
  { name: 'Demand Forecast', path: '/dashboard/farmer/forecast', icon: BarChart3 },
  { name: 'Logistics', path: '/dashboard/logistics', icon: Truck },
  { name: 'Tenders', path: '/dashboard/tenders', icon: Search },
  { name: 'Sample Requests', path: '/dashboard/farmer/samples', icon: Package },
  { name: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Notifications', path: '/dashboard/notifications', icon: Bell },
  { name: 'Product Insights', path: '/dashboard/farmer/insights', icon: Target },
  { name: 'Language', path: '/dashboard/settings/language', icon: Globe },
  { name: 'Buyer Search', path: '/dashboard/farmer/buyer-search', icon: Search },
];

const buyerMenu = [
  { name: 'Dashboard', path: '/dashboard/buyer', icon: TrendingUp },
  { name: 'Supplier Recommendations', path: '/dashboard/buyer/suppliers', icon: UserIcon },
  { name: 'Product Search', path: '/dashboard/buyer/products/search', icon: Search },
  { name: 'Bulk Orders', path: '/dashboard/buyer/bulk', icon: Package },
  { name: 'RFQ/Tenders', path: '/dashboard/buyer/tenders', icon: FileText },
  { name: 'Messages', path: '/dashboard/messages', icon: Mail },
  { name: 'Proposals', path: '/dashboard/proposals', icon: FileText },
  { name: 'Order Tracking', path: '/dashboard/buyer/tracking', icon: Truck },
  { name: 'Contracts', path: '/dashboard/contracts', icon: FileText },
  { name: 'Blockchain Verify', path: '/dashboard/blockchain/verify', icon: ShieldCheck },
  { name: 'Supplier Reputation', path: '/dashboard/buyer/reputation', icon: CheckCircle },
  { name: 'Profile', path: '/dashboard/profile', icon: UserIcon },
  { name: 'Demand Forecast', path: '/dashboard/buyer/forecast', icon: BarChart3 },
  { name: 'Logistics', path: '/dashboard/logistics', icon: Truck },
  { name: 'Inventory', path: '/dashboard/buyer/inventory', icon: Boxes },
  { name: 'Auto Reorder', path: '/dashboard/buyer/auto-reorder', icon: Target },
  { name: 'Supplier Compare', path: '/dashboard/buyer/compare', icon: Map },
  { name: 'Payments', path: '/dashboard/payments', icon: FileText },
  { name: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Export', path: '/dashboard/buyer/export', icon: Globe },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname() || '';
  
  // Try to safely access role, fallback to buyer
  // const user = useSelector((state: any) => state.auth?.user) || { role: 'buyer', name: 'User' };
  const role = pathname.includes('farmer') ? 'farmer' : 'buyer';
  const menuItems = role === 'farmer' ? farmerMenu : buyerMenu;

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 min-h-screen">
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 280 }}
        animate={{ width: collapsed ? 80 : 280 }}
        className="border-r border-white/20 dark:border-gray-800/50 flex flex-col z-20 h-screen sticky top-0"
        style={{
          backdropFilter: 'blur(10px)',
          background: 'rgba(255, 255, 255, 0.1)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)'
        }}
      >
        <div className="flex items-center justify-between w-full p-4 border-b border-white/10 dark:border-gray-800/30">
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600"
              >
                ODOP Connect
              </motion.span>
            )}
          </AnimatePresence>
          <button onClick={() => setCollapsed(!collapsed)} className="text-gray-500 hover:text-gray-900 p-2 rounded-lg hover:bg-white/10">
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto w-full py-2 space-y-1 custom-scrollbar">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.path);

            return (
              <Link
                key={index}
                href={item.path}
                className={`flex items-center w-full px-4 py-3 group relative ${
                  isActive
                    ? 'text-primary-600 bg-primary-50/50 dark:bg-primary-900/20 border-r-4 border-primary-600'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/50'
                }`}
              >
                <div className={(collapsed ? 'mx-auto' : 'mr-4') + ' flex-shrink-0'}>
                  <Icon size={20} className={isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-gray-900 dark:group-hover:text-white'} />
                </div>
                {!collapsed && <span className="truncate font-medium text-sm">{item.name}</span>}
              </Link>
            );
          })}
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/20 dark:border-gray-800/50 flex items-center justify-between px-6 sticky top-0 z-10"
                style={{ backdropFilter: 'blur(10px)', background: 'rgba(255, 255, 255, 0.1)' }}>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white capitalize truncate">
            {pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
          </h2>
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-500 hover:text-gray-900 rounded-full hover:bg-white/10">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-indigo-500 flex items-center justify-center text-white font-bold">U</div>
              <div className="hidden md:block">
                <p className="text-sm font-medium">User</p>
                <p className="text-xs text-gray-500 capitalize">{role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
             <AnimatePresence mode="wait">
               {children}
             </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
