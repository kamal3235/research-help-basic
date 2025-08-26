"use client";

import { useState } from "react";
import { 
  MagnifyingGlassIcon, 
  BookmarkIcon, 
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  UserIcon
} from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolidIcon } from "@heroicons/react/24/solid";
import type { PubMedArticle, PubMedSearchResult } from "@/lib/pubmed";
import type { GoogleScholarArticle, GoogleScholarSearchResult } from "@/lib/google-scholar";

type SearchResult = PubMedSearchResult | GoogleScholarSearchResult;
type Article = PubMedArticle | GoogleScholarArticle;

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [pubmedResults, setPubmedResults] = useState<PubMedSearchResult | null>(null);
  const [scholarResults, setScholarResults] = useState<GoogleScholarSearchResult | null>(null);
  const [activeTab, setActiveTab] = useState<'pubmed' | 'scholar'>('pubmed');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedReferences, setSavedReferences] = useState<Set<string>>(new Set());

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // Search both PubMed and Google Scholar simultaneously
      const [pubmedResponse, scholarResponse] = await Promise.all([
        fetch(`/api/search/pubmed?q=${encodeURIComponent(query)}`),
        fetch(`/api/search/google-scholar?q=${encodeURIComponent(query)}`)
      ]);
      
      if (pubmedResponse.ok) {
        const pubmedData: PubMedSearchResult = await pubmedResponse.json();
        setPubmedResults(pubmedData);
      }

      if (scholarResponse.ok) {
        const scholarData: GoogleScholarSearchResult = await scholarResponse.json();
        setScholarResults(scholarData);
      }

      if (!pubmedResponse.ok && !scholarResponse.ok) {
        throw new Error('Both searches failed');
      }
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const saveReference = (article: PubMedArticle) => {
    try {
      // Save to localStorage using our local storage manager
      const { storage } = require('@/lib/local-storage');
      
      storage.saveReference({
        title: article.title,
        authors: article.authors,
        journal: article.journal,
        year: article.year,
        doi: article.doi,
        pmid: article.pmid,
        url: article.url,
        abstract: article.abstract,
        keywords: article.keywords || [],
      });

      setSavedReferences(prev => new Set(prev.add(article.id)));
      console.log('Reference saved locally!');
    } catch (error) {
      console.error('Failed to save reference:', error);
    }
  };



  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Literature Search</h1>
        <p className="text-gray-600">
          Search PubMed for academic papers and research articles
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter search terms (e.g., 'machine learning healthcare')"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Results */}
      {results && (
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Found {results.total.toLocaleString()} results for "{results.query}"
            </h2>
            <p className="text-gray-600 mt-1">
              Showing {results.articles.length} articles
            </p>
          </div>

          <div className="space-y-6">
            {results.articles.map((article) => (
              <div
                key={article.id}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600 transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>
                    
                    <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 mr-1" />
                        <span>
                          {article.authors.length > 0 
                            ? article.authors.slice(0, 3).join(", ") + 
                              (article.authors.length > 3 ? ", et al." : "")
                            : "No authors listed"
                          }
                        </span>
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        <span>{article.year}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-3">
                      <span className="font-medium">Journal:</span> {article.journal}
                    </p>

                    <div className="flex items-center space-x-4 text-sm">
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">
                        PMID: {article.pmid}
                      </span>
                      {article.doi && (
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          DOI: {article.doi}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <ArrowTopRightOnSquareIcon className="h-4 w-4 mr-1" />
                      View
                    </a>
                    
                    <button
                      onClick={() => saveReference(article)}
                      disabled={savedReferences.has(article.id)}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-green-600 disabled:cursor-not-allowed"
                    >
                      {savedReferences.has(article.id) ? (
                        <>
                          <BookmarkSolidIcon className="h-4 w-4 mr-1" />
                          Saved
                        </>
                      ) : (
                        <>
                          <BookmarkIcon className="h-4 w-4 mr-1" />
                          Save
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {results.articles.length === 0 && (
            <div className="text-center py-12">
              <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try different search terms or check your spelling.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Initial State */}
      {!results && !loading && (
        <div className="text-center py-12">
          <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Start your search</h3>
          <p className="mt-1 text-sm text-gray-500">
            Enter keywords to search for academic papers in PubMed.
          </p>
        </div>
      )}
    </div>
  );
}
