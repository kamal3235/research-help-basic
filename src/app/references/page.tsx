"use client";

import { useState, useEffect } from "react";
import { 
  BookOpenIcon,
  TrashIcon,
  DocumentDuplicateIcon,
  AdjustmentsHorizontalIcon,
  MagnifyingGlassIcon,
  ArrowTopRightOnSquareIcon
} from "@heroicons/react/24/outline";
import { CitationFormatter, type CitationStyle, type Reference } from "@/lib/citations";

export default function ReferencesPage() {
  const [references, setReferences] = useState<Reference[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<CitationStyle>('APA');
  const [selectedReferences, setSelectedReferences] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchReferences();
  }, []);

  const fetchReferences = () => {
    try {
      // Load references from localStorage
      const { storage } = require('@/lib/local-storage');
      const data = storage.getReferences();
      setReferences(data);
    } catch (error) {
      console.error('Failed to fetch references:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteReference = (id: string) => {
    if (!confirm('Are you sure you want to delete this reference?')) return;

    try {
      const { storage } = require('@/lib/local-storage');
      const success = storage.deleteReference(id);
      
      if (success) {
        setReferences(prev => prev.filter(ref => ref.id !== id));
        setSelectedReferences(prev => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
      }
    } catch (error) {
      console.error('Failed to delete reference:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const exportSelected = (format: 'bibtex' | 'text' | 'json' | 'csv') => {
    const selectedRefs = references.filter(ref => selectedReferences.has(ref.id));
    
    if (selectedRefs.length === 0) {
      alert('Please select some references to export');
      return;
    }

    let content = '';
    let filename = '';
    let mimeType = '';

    switch (format) {
      case 'bibtex':
        content = CitationFormatter.exportBibTeX(selectedRefs);
        filename = 'references.bib';
        mimeType = 'text/plain';
        break;
        
      case 'text':
        content = selectedRefs.map(ref => 
          CitationFormatter.format(ref, selectedStyle)
        ).join('\n\n');
        filename = `references_${selectedStyle.toLowerCase()}.txt`;
        mimeType = 'text/plain';
        break;
        
      case 'json':
        content = JSON.stringify(selectedRefs, null, 2);
        filename = 'references.json';
        mimeType = 'application/json';
        break;
        
      case 'csv':
        const csvHeaders = 'Title,Authors,Journal,Year,DOI,PMID,URL';
        const csvRows = selectedRefs.map(ref => [
          `"${ref.title.replace(/"/g, '""')}"`,
          `"${ref.authors.join('; ').replace(/"/g, '""')}"`,
          `"${ref.journal || ''}".replace(/"/g, '""')`,
          ref.year || '',
          ref.doi || '',
          ref.pmid || '',
          ref.url || ''
        ].join(','));
        content = [csvHeaders, ...csvRows].join('\n');
        filename = 'references.csv';
        mimeType = 'text/csv';
        break;
    }

    // Download file
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportAllData = () => {
    const { storage } = require('@/lib/local-storage');
    const allData = storage.exportAllData();
    
    const content = JSON.stringify(allData, null, 2);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `research_help_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        const { storage } = require('@/lib/local-storage');
        
        if (storage.importData(data)) {
          fetchReferences();
          alert('Data imported successfully!');
        } else {
          alert('Failed to import data. Please check the file format.');
        }
      } catch (error) {
        alert('Invalid file format. Please select a valid JSON backup file.');
      }
    };
    reader.readAsText(file);
    
    // Reset input
    event.target.value = '';
  };

  const filteredReferences = references.filter(ref =>
    ref.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ref.authors.some(author => author.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (ref.journal && ref.journal.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const toggleReferenceSelection = (id: string) => {
    setSelectedReferences(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const selectAll = () => {
    setSelectedReferences(new Set(filteredReferences.map(ref => ref.id)));
  };

  const deselectAll = () => {
    setSelectedReferences(new Set());
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reference Library</h1>
            <p className="text-gray-600">
              Manage your saved references and generate citations
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={exportAllData}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <DocumentDuplicateIcon className="h-4 w-4 mr-2" />
              Backup All Data
            </button>
            <label className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer">
              <DocumentDuplicateIcon className="h-4 w-4 mr-2" />
              Import Data
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search references..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-400" />
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value as CitationStyle)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="APA">APA</option>
                <option value="MLA">MLA</option>
                <option value="Chicago">Chicago</option>
                <option value="Harvard">Harvard</option>
                <option value="Vancouver">Vancouver</option>
              </select>
            </div>
          </div>
        </div>

        {selectedReferences.size > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                {selectedReferences.size} reference{selectedReferences.size !== 1 ? 's' : ''} selected
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => exportSelected('text')}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  <DocumentDuplicateIcon className="h-4 w-4 mr-1" />
                  Download Citations
                </button>
                <button
                  onClick={() => exportSelected('bibtex')}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  <DocumentDuplicateIcon className="h-4 w-4 mr-1" />
                  Download BibTeX
                </button>
                <button
                  onClick={() => exportSelected('csv')}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  <DocumentDuplicateIcon className="h-4 w-4 mr-1" />
                  Download CSV
                </button>
                <button
                  onClick={() => exportSelected('json')}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  <DocumentDuplicateIcon className="h-4 w-4 mr-1" />
                  Download JSON
                </button>
                <button
                  onClick={deselectAll}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Deselect All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* References List */}
      {filteredReferences.length > 0 && (
        <div className="mb-4 flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Showing {filteredReferences.length} of {references.length} references
          </p>
          {selectedReferences.size === 0 && (
            <button
              onClick={selectAll}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Select All
            </button>
          )}
        </div>
      )}

      <div className="space-y-4">
        {filteredReferences.map((reference) => (
          <div
            key={reference.id}
            className={`bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow ${
              selectedReferences.has(reference.id) ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start space-x-4">
              <input
                type="checkbox"
                checked={selectedReferences.has(reference.id)}
                onChange={() => toggleReferenceSelection(reference.id)}
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {reference.title}
                </h3>
                
                <div className="text-sm text-gray-600 mb-3">
                  <p className="mb-1">
                    <span className="font-medium">Authors:</span>{' '}
                    {reference.authors.length > 0 ? reference.authors.join(', ') : 'No authors listed'}
                  </p>
                  {reference.journal && (
                    <p className="mb-1">
                      <span className="font-medium">Journal:</span> {reference.journal}
                    </p>
                  )}
                  {reference.year && (
                    <p className="mb-1">
                      <span className="font-medium">Year:</span> {reference.year}
                    </p>
                  )}
                  {reference.doi && (
                    <p className="mb-1">
                      <span className="font-medium">DOI:</span> {reference.doi}
                    </p>
                  )}
                  {reference.pmid && (
                    <p className="mb-1">
                      <span className="font-medium">PMID:</span> {reference.pmid}
                    </p>
                  )}
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-md p-3 mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    {selectedStyle} Citation:
                  </p>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {CitationFormatter.format(reference, selectedStyle)}
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => copyToClipboard(CitationFormatter.format(reference, selectedStyle))}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <DocumentDuplicateIcon className="h-4 w-4 mr-1" />
                    Copy Citation
                  </button>
                  
                  {reference.url && (
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    >
                      <ArrowTopRightOnSquareIcon className="h-4 w-4 mr-1" />
                      View Article
                    </a>
                  )}
                  
                  <button
                    onClick={() => deleteReference(reference.id)}
                    className="inline-flex items-center px-3 py-1 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                  >
                    <TrashIcon className="h-4 w-4 mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredReferences.length === 0 && !loading && (
        <div className="text-center py-12">
          <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            {searchTerm ? 'No matching references' : 'No references yet'}
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm 
              ? 'Try different search terms or clear the search to see all references.'
              : 'Start by searching for papers and saving them to your library.'
            }
          </p>
          {!searchTerm && (
            <div className="mt-6">
              <a
                href="/search"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                <MagnifyingGlassIcon className="h-4 w-4 mr-2" />
                Search Literature
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
