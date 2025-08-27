"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
// No auth imports needed anymore
import {
  BookOpenIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  ChartBarIcon,
  PlusIcon,
  CalendarIcon,
  AcademicCapIcon,
  UserIcon
} from "@heroicons/react/24/outline";

interface DashboardStats {
  totalReferences: number;
  recentReferences: any[];
  totalProjects: number;
  recentActivity: any[];
}

export default function DashboardPage() {
  // No auth needed anymore
  const [stats, setStats] = useState<DashboardStats>({
    totalReferences: 0,
    recentReferences: [],
    totalProjects: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = () => {
    try {
      // Load data from localStorage
      const { storage } = require('@/lib/local-storage');
      const references = storage.getReferences();
      const projects = storage.getProjects();
      
      setStats({
        totalReferences: references.length,
        recentReferences: references.slice(0, 5),
        totalProjects: projects.length,
        recentActivity: []
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const quickActions = [
    {
      name: "Search Literature",
      description: "Find new research papers",
      href: "/search",
      icon: MagnifyingGlassIcon,
      color: "bg-blue-500",
    },
    {
      name: "Manage References",
      description: "View and organize citations",
      href: "/references",
      icon: BookOpenIcon,
      color: "bg-green-500",
    },
    {
      name: "Create Project",
      description: "Start a new research project",
      href: "/projects/new",
      icon: PlusIcon,
      color: "bg-purple-500",
    },
    {
      name: "View Projects",
      description: "Access existing projects",
      href: "/projects",
      icon: DocumentTextIcon,
      color: "bg-orange-500",
    },
  ];

  const statCards = [
    {
      name: "Total References",
      value: stats.totalReferences.toString(),
      icon: BookOpenIcon,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      name: "Projects",
      value: stats.totalProjects.toString(),
      icon: DocumentTextIcon,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      name: "Recent Searches",
      value: "0", // Placeholder
      icon: MagnifyingGlassIcon,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      name: "Citations Generated",
      value: "0", // Placeholder
      icon: ChartBarIcon,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg px-6 py-8 text-white">
          <div className="flex items-center justify-between">
            <div>
                          <h1 className="text-3xl font-bold mb-2">
              Welcome to Research Help!
            </h1>
              <p className="text-blue-100 text-lg">
                Ready to advance your research today?
              </p>
            </div>
            <div className="hidden sm:block">
              <AcademicCapIcon className="h-16 w-16 text-blue-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className={`flex-shrink-0 p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                href={action.href}
                className="group relative bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`flex-shrink-0 p-2 rounded-md ${action.color} text-white`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                      {action.name}
                    </h3>
                    <p className="text-xs text-gray-500">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent References */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent References</h2>
            <Link
              href="/references"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              View all
            </Link>
          </div>
          
          {stats.recentReferences.length > 0 ? (
            <div className="space-y-3">
              {stats.recentReferences.map((ref) => (
                <div key={ref.id} className="border-b border-gray-100 pb-3 last:border-b-0">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                    {ref.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {ref.authors.slice(0, 2).join(', ')}
                    {ref.authors.length > 2 && ', et al.'}
                    {ref.year && ` • ${ref.year}`}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BookOpenIcon className="mx-auto h-8 w-8 text-gray-400" />
              <p className="mt-2 text-sm text-gray-500">No references yet</p>
              <Link
                href="/search"
                className="mt-2 inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100"
              >
                Start searching
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* User Profile Section */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h2>
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
              <UserIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900">Local Research Session</h3>
            <p className="text-sm text-gray-500">All data stored locally on your machine</p>
          </div>
        </div>
      </div>

      {/* Getting Started Guide */}
      {stats.totalReferences === 0 && (
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Getting Started</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
                1
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900">Search for literature</p>
                <p className="text-xs text-blue-700">Use our PubMed integration to find relevant papers</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
                2
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900">Save references</p>
                <p className="text-xs text-blue-700">Build your personal research library</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-medium">
                3
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900">Generate citations</p>
                <p className="text-xs text-blue-700">Format references in APA, MLA, Chicago, and more</p>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Link
              href="/search"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Start Your First Search
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
