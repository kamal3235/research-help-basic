"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  AcademicCapIcon,
  UserIcon,
  MagnifyingGlassIcon,
  BookOpenIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from "@heroicons/react/24/outline";

export default function WelcomePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const steps = [
    {
      id: 0,
      title: "Welcome to Research Help",
      description: "Your complete research workflow assistant",
      content: (
        <div className="text-center space-y-6">
          <AcademicCapIcon className="mx-auto h-24 w-24 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">Welcome, Researcher!</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Research Help is designed to streamline your entire research workflow - from finding papers 
            to organizing references and managing your research documents. Everything stays on your machine 
            for complete privacy.
          </p>
          <div className="bg-blue-50 rounded-lg p-6 text-left">
            <h3 className="font-semibold text-blue-900 mb-3">What you'll learn:</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-center"><CheckCircleIcon className="h-5 w-5 mr-2" />How to set up your ORCID profile integration</li>
              <li className="flex items-center"><CheckCircleIcon className="h-5 w-5 mr-2" />Search and save papers from PubMed & Google Scholar</li>
              <li className="flex items-center"><CheckCircleIcon className="h-5 w-5 mr-2" />Organize references and track URLs in your dashboard</li>
              <li className="flex items-center"><CheckCircleIcon className="h-5 w-5 mr-2" />Manage local documents (Google Docs, Word, etc.)</li>
              <li className="flex items-center"><CheckCircleIcon className="h-5 w-5 mr-2" />Create a comprehensive research dashboard</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: "ORCID Setup & Integration",
      description: "Connect your academic identity",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <UserIcon className="mx-auto h-16 w-16 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900 mt-4">ORCID Integration</h2>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="font-semibold text-green-900 mb-3">Step 1: Get Your ORCID ID</h3>
            <p className="text-green-800 mb-4">
              ORCID provides a persistent digital identifier that distinguishes you from other researchers.
            </p>
            <a 
              href="https://orcid.org/register" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Register for ORCID <ArrowRightIcon className="h-4 w-4 ml-2" />
            </a>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-3">Step 2: Add Your Information</h3>
            <p className="text-blue-800 mb-4">
              Once you have your ORCID ID, you can add it to your local profile. All information 
              is stored on your machine only.
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ORCID ID</label>
                <input 
                  type="text" 
                  placeholder="0000-0000-0000-0000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  placeholder="Dr. Jane Smith"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
                <input 
                  type="text" 
                  placeholder="University of Research"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Save to Local Profile
              </button>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-start">
              <ExclamationCircleIcon className="h-5 w-5 text-yellow-600 mt-1 mr-2" />
              <div>
                <h4 className="font-medium text-yellow-900">Privacy Note</h4>
                <p className="text-yellow-800 text-sm">
                  All your information is stored locally on your machine. We never send your personal 
                  data or research information to external servers.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Literature Search Workflow",
      description: "Find and save research papers",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <MagnifyingGlassIcon className="mx-auto h-16 w-16 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Search & Discovery</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-purple-50 rounded-lg p-6">
              <h3 className="font-semibold text-purple-900 mb-3">PubMed Search</h3>
              <p className="text-purple-800 mb-4">
                Search biomedical literature with advanced filters and MeSH terms.
              </p>
              <ul className="space-y-2 text-sm text-purple-700">
                <li>• Access 34+ million citations</li>
                <li>• Advanced search operators</li>
                <li>• Direct citation export</li>
                <li>• DOI and PMID tracking</li>
              </ul>
            </div>

            <div className="bg-indigo-50 rounded-lg p-6">
              <h3 className="font-semibold text-indigo-900 mb-3">Google Scholar</h3>
              <p className="text-indigo-800 mb-4">
                Broader academic search across all disciplines and formats.
              </p>
              <ul className="space-y-2 text-sm text-indigo-700">
                <li>• Cross-disciplinary coverage</li>
                <li>• Citation metrics tracking</li>
                <li>• Related articles discovery</li>
                <li>• Author profile insights</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">URL Preservation Workflow</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
                <div>
                  <h4 className="font-medium">Search for Papers</h4>
                  <p className="text-sm text-gray-600">Use our integrated search to find relevant literature</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
                <div>
                  <h4 className="font-medium">Add to Dashboard</h4>
                  <p className="text-sm text-gray-600">Each paper includes "Add URL to Dashboard" option</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
                <div>
                  <h4 className="font-medium">Automatic Tracking</h4>
                  <p className="text-sm text-gray-600">URLs are saved with metadata and accessible from dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Reference Management",
      description: "Organize your citations",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <BookOpenIcon className="mx-auto h-16 w-16 text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Reference Organization</h2>
          </div>

          <div className="bg-red-50 rounded-lg p-6">
            <h3 className="font-semibold text-red-900 mb-3">Automatic Reference Saving</h3>
            <p className="text-red-800 mb-4">
              Every paper you find through our search is automatically formatted and ready to save.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-red-900 mb-2">Citation Styles Supported:</h4>
                <ul className="space-y-1 text-sm text-red-700">
                  <li>• APA (7th Edition)</li>
                  <li>• MLA (9th Edition)</li>
                  <li>• Chicago (17th Edition)</li>
                  <li>• Harvard Style</li>
                  <li>• Vancouver Style</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-red-900 mb-2">Export Formats:</h4>
                <ul className="space-y-1 text-sm text-red-700">
                  <li>• BibTeX (.bib files)</li>
                  <li>• CSV spreadsheets</li>
                  <li>• JSON backup files</li>
                  <li>• Formatted text citations</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-lg p-6">
            <h3 className="font-semibold text-orange-900 mb-3">Dashboard Integration</h3>
            <p className="text-orange-800 mb-4">
              Your references section in the dashboard shows:
            </p>
            <div className="space-y-2 text-orange-700">
              <div className="flex items-center"><CheckCircleIcon className="h-4 w-4 mr-2" />Total references saved</div>
              <div className="flex items-center"><CheckCircleIcon className="h-4 w-4 mr-2" />Recent additions with dates</div>
              <div className="flex items-center"><CheckCircleIcon className="h-4 w-4 mr-2" />Quick search and filtering</div>
              <div className="flex items-center"><CheckCircleIcon className="h-4 w-4 mr-2" />Bulk export options</div>
              <div className="flex items-center"><CheckCircleIcon className="h-4 w-4 mr-2" />Citation style preview</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Document Organization",
      description: "Manage your research documents",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <DocumentTextIcon className="mx-auto h-16 w-16 text-teal-600" />
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Local Document Management</h2>
          </div>

          <div className="bg-teal-50 rounded-lg p-6">
            <h3 className="font-semibold text-teal-900 mb-3">Supported Document Types</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📄</div>
                <h4 className="font-medium text-teal-900">Google Docs</h4>
                <p className="text-sm text-teal-700">Online collaborative writing</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📝</div>
                <h4 className="font-medium text-teal-900">Microsoft Word</h4>
                <p className="text-sm text-teal-700">Desktop document editing</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl mb-2">📋</div>
                <h4 className="font-medium text-teal-900">Other Formats</h4>
                <p className="text-sm text-teal-700">PDF, LaTeX, Markdown</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-3">Organization Strategy</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-blue-900 mb-2">1. Create Project Folders</h4>
                <p className="text-blue-800 text-sm">
                  Organize documents by research project, thesis chapter, or publication.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-2">2. Link Documents to Dashboard</h4>
                <p className="text-blue-800 text-sm">
                  Add local file paths or cloud document URLs to your dashboard for quick access.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-2">3. Track Version History</h4>
                <p className="text-blue-800 text-sm">
                  Use your dashboard to note important versions and revision dates.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="font-semibold text-green-900 mb-3">Dashboard Document Tracking</h3>
            <p className="text-green-800 mb-4">Add document links with custom notes:</p>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Document Name</label>
                <input 
                  type="text" 
                  placeholder="Chapter 3 - Literature Review"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Document URL/Path</label>
                <input 
                  type="text" 
                  placeholder="https://docs.google.com/document/d/... or C:/Documents/..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea 
                  placeholder="Working draft, needs peer review..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  rows={2}
                />
              </div>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                Add to Dashboard
              </button>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "Your Research Dashboard",
      description: "Complete overview of your work",
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <ChartBarIcon className="mx-auto h-16 w-16 text-indigo-600" />
            <h2 className="text-2xl font-bold text-gray-900 mt-4">Dashboard Overview</h2>
          </div>

          <div className="bg-indigo-50 rounded-lg p-6">
            <h3 className="font-semibold text-indigo-900 mb-3">Your Dashboard Includes:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-indigo-900">📊 Research Metrics</h4>
                <ul className="space-y-1 text-sm text-indigo-700">
                  <li>• Total references saved</li>
                  <li>• Documents tracked</li>
                  <li>• Search history</li>
                  <li>• Recent activity timeline</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium text-indigo-900">🔗 Quick Access</h4>
                <ul className="space-y-1 text-sm text-indigo-700">
                  <li>• Saved URLs and papers</li>
                  <li>• Document shortcuts</li>
                  <li>• Reference library</li>
                  <li>• Export tools</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-900 mb-3">URL Management Workflow</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">?</div>
                <div className="flex-1">
                  <p className="text-yellow-800 font-medium">
                    "Do you want to add this URL to your dashboard?"
                  </p>
                  <p className="text-yellow-700 text-sm">
                    This prompt appears when you view papers, giving you choice to save URLs for later access.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Ready to Start?</h3>
            <p className="text-gray-700 mb-4">
              Your dashboard is your research command center. Everything you save, search, and organize 
              will be reflected here, giving you a complete snapshot of your research progress.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium"
            >
              Go to Your Dashboard <ArrowRightIcon className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps([...completedSteps, currentStep]);
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Progress Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">Research Help Setup Guide</h1>
            <span className="text-sm text-gray-500">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="flex space-x-2">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => goToStep(index)}
                className={`flex-1 h-2 rounded-full transition-colors ${
                  index === currentStep 
                    ? 'bg-blue-600' 
                    : completedSteps.includes(index)
                    ? 'bg-green-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          
          {/* Step Labels */}
          <div className="flex justify-between mt-2">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => goToStep(index)}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  index === currentStep 
                    ? 'bg-blue-100 text-blue-800' 
                    : completedSteps.includes(index)
                    ? 'bg-green-100 text-green-800'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {step.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg font-bold">
                {currentStep + 1}
              </span>
              <h1 className="text-2xl font-bold text-gray-900">{steps[currentStep].title}</h1>
            </div>
            <p className="text-gray-600">{steps[currentStep].description}</p>
          </div>

          {/* Step Content */}
          <div className="mb-8">
            {steps[currentStep].content}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-6 border-t">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <div className="text-sm text-gray-500">
              {currentStep + 1} of {steps.length}
            </div>

            {currentStep === steps.length - 1 ? (
              <Link
                href="/dashboard"
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
              >
                Start Researching!
              </Link>
            ) : (
              <button
                onClick={nextStep}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
