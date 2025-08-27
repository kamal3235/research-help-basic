"use client";

import { useState } from "react";
import { useUser } from "./providers";
import Link from "next/link";
import { 
  Bars3Icon, 
  XMarkIcon, 
  AcademicCapIcon,
  MagnifyingGlassIcon,
  BookOpenIcon,
  DocumentTextIcon,
  UserCircleIcon
} from "@heroicons/react/24/outline";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // No auth needed anymore - keeping for consistency

  const navigation = [
    { name: "Setup Guide", href: "/welcome", icon: UserCircleIcon },
    { name: "Dashboard", href: "/dashboard", icon: AcademicCapIcon },
    { name: "Literature Search", href: "/search", icon: MagnifyingGlassIcon },
    { name: "References", href: "/references", icon: BookOpenIcon },
    { name: "Projects", href: "/projects", icon: DocumentTextIcon },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <AcademicCapIcon className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Research Help</span>
              </Link>
            </div>
            
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-gray-900 hover:border-gray-300 border-b-2 border-transparent transition-colors"
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                  </Link>
                ))}
            </div>
          </div>

                        <div className="hidden sm:ml-6 sm:flex sm:items-center">
                <div className="flex items-center space-x-2">
                  <UserCircleIcon className="h-6 w-6 text-gray-400" />
                  <span className="text-sm text-gray-700">Research Help</span>
                </div>
              </div>

          <div className="sm:hidden flex items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="flex items-center">
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.name}
                </div>
              </Link>
            ))}
          </div>
          
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="px-4 py-2">
              <div>
                <div className="text-base font-medium text-gray-800">Research Help</div>
                <div className="text-sm font-medium text-gray-500">Local research workspace</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
