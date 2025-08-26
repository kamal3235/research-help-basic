"use client";

import { useUser } from "@/components/providers";
import Link from "next/link";
import { 
  AcademicCapIcon,
  MagnifyingGlassIcon,
  BookOpenIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserGroupIcon
} from "@heroicons/react/24/outline";

const features = [
  {
    name: "Literature Search",
    description: "Search PubMed and Google Scholar to find relevant research papers and articles.",
    icon: MagnifyingGlassIcon,
    href: "/search",
  },
  {
    name: "Reference Management",
    description: "Organize and format your citations in APA, MLA, Chicago, and other styles.",
    icon: BookOpenIcon,
    href: "/references",
  },
  {
    name: "Project Organization",
    description: "Create and manage research projects with notes, references, and collaboration.",
    icon: DocumentTextIcon,
    href: "/projects",
  },
  {
    name: "ORCID Integration",
    description: "Connect with your ORCID profile to sync your publications and credentials.",
    icon: UserGroupIcon,
    href: "/profile",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <AcademicCapIcon className="mx-auto h-16 w-16 text-blue-600" />
          <h1 className="mt-6 text-4xl font-bold text-gray-900 sm:text-6xl">
            Research Help
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Streamline your academic research workflow with powerful tools for literature search, 
            reference management, and collaboration. Connect with ORCID and access comprehensive research resources.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/search"
              className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              🔍 Start Literature Search
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-8 py-3 border border-gray-300 text-lg font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              📊 Go to Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Everything you need for research
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Comprehensive tools designed specifically for academic researchers
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{feature.name}</h3>
                </div>
              </div>
              <p className="mt-4 text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to enhance your research?
            </h2>
            <p className="mt-4 text-xl text-blue-100">
              Join thousands of researchers who trust Research Help for their academic work.
            </p>
            <div className="mt-8">
              <Link
                href="/search"
                className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-600 focus:ring-white transition-colors"
              >
                Start Researching Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}