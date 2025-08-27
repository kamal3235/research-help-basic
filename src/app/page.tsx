"use client";

import { useUser } from "@/components/providers";
import Link from "next/link";
import { 
  AcademicCapIcon,
  MagnifyingGlassIcon,
  BookOpenIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ArrowRightIcon
} from "@heroicons/react/24/outline";

const features = [
  {
    name: "Literature Search",
    description: "Search PubMed and Google Scholar to find relevant research papers and articles. Save URLs directly to your dashboard.",
    icon: MagnifyingGlassIcon,
    href: "/search",
  },
  {
    name: "Reference Management",
    description: "Organize and format your citations in APA, MLA, Chicago, Harvard, and Vancouver styles. Export as BibTeX, CSV, or JSON.",
    icon: BookOpenIcon,
    href: "/references",
  },
  {
    name: "Project Organization",
    description: "Manage your research projects and documents. Track local files like Google Docs and Word documents.",
    icon: DocumentTextIcon,
    href: "/projects",
  },
  {
    name: "Setup Guide",
    description: "Complete onboarding guide covering ORCID setup, research workflow, and document organization strategies.",
    icon: UserGroupIcon,
    href: "/welcome",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <AcademicCapIcon className="mx-auto h-16 w-16 text-emerald-600" />
                    <h1 className="mt-6 text-4xl font-bold text-gray-900 sm:text-6xl">
            Research Help
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Streamline your academic research workflow with powerful tools for literature search,
            reference management, and collaboration. Your data stays private on your machine.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/welcome"
              className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              🎓 Start Setup Guide
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center px-8 py-3 border border-gray-300 text-lg font-medium rounded-md text-emerald-700 bg-white hover:bg-emerald-50 hover:scale-105 hover:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              🔍 Start Literature Search
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-8 py-3 border border-gray-300 text-lg font-medium rounded-md text-emerald-700 bg-white hover:bg-emerald-50 hover:scale-105 hover:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-300 shadow-lg hover:shadow-xl"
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
          <p className="mt-2 text-sm text-emerald-600 font-medium">
            Click any feature below to get started →
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2 relative">
          {features.map((feature) => (
            <Link
              key={feature.name}
              href={feature.href}
              className="group block"
            >
              <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 hover:border-emerald-400 hover:-translate-y-2 hover:scale-105 cursor-pointer backdrop-blur-sm bg-opacity-90 relative overflow-hidden group-hover:bg-gray-750">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <feature.icon className="h-8 w-8 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-white group-hover:text-emerald-200 transition-colors duration-300">
                      {feature.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center text-emerald-400 group-hover:text-emerald-300 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-sm font-medium">Explore</span>
                  <ArrowRightIcon className="h-4 w-4 ml-1 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to enhance your research?
            </h2>
            <p className="mt-4 text-xl text-emerald-100">
              Join thousands of researchers who trust Research Help for their academic work.
            </p>
            <div className="mt-8">
              <Link
                href="/search"
                className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-emerald-700 bg-white hover:bg-emerald-50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-emerald-600 focus:ring-white transition-all duration-300 shadow-lg hover:shadow-xl"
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