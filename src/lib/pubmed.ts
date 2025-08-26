export interface PubMedArticle {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi?: string;
  pmid: string;
  abstract?: string;
  keywords: string[];
  url: string;
}

export interface PubMedSearchResult {
  articles: PubMedArticle[];
  total: number;
  query: string;
}

const PUBMED_BASE_URL = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';

export class PubMedAPI {
  private async makeRequest(endpoint: string, params: Record<string, string>): Promise<any> {
    const url = new URL(`${PUBMED_BASE_URL}/${endpoint}`);
    
    // Add default parameters
    params.db = params.db || 'pubmed';
    params.retmode = params.retmode || 'json';
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`PubMed API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  }

  async search(query: string, retmax: number = 20, retstart: number = 0): Promise<PubMedSearchResult> {
    try {
      // First, search for article IDs
      const searchData = await this.makeRequest('esearch.fcgi', {
        term: query,
        retmax: retmax.toString(),
        retstart: retstart.toString(),
        sort: 'relevance'
      });

      const ids = searchData.esearchresult?.idlist || [];
      const total = parseInt(searchData.esearchresult?.count || '0');

      if (ids.length === 0) {
        return { articles: [], total, query };
      }

      // Then fetch detailed information for these IDs
      const summaryData = await this.makeRequest('esummary.fcgi', {
        id: ids.join(','),
        retmode: 'json'
      });

      const articles: PubMedArticle[] = [];

      for (const id of ids) {
        const articleData = summaryData.result?.[id];
        if (!articleData) continue;

        const authors = (articleData.authors || []).map((author: any) => author.name).slice(0, 5);
        const year = articleData.pubdate ? parseInt(articleData.pubdate.split(' ')[0]) : new Date().getFullYear();

        articles.push({
          id,
          title: articleData.title || 'No title available',
          authors,
          journal: articleData.fulljournalname || articleData.source || 'Unknown journal',
          year,
          doi: articleData.elocationid?.startsWith('doi:') ? articleData.elocationid.replace('doi:', '') : undefined,
          pmid: id,
          abstract: undefined, // Will be fetched separately if needed
          keywords: [],
          url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`
        });
      }

      return { articles, total, query };
    } catch (error) {
      console.error('PubMed search error:', error);
      throw new Error('Failed to search PubMed. Please try again.');
    }
  }

  async getAbstract(pmid: string): Promise<string | null> {
    try {
      const data = await this.makeRequest('efetch.fcgi', {
        id: pmid,
        rettype: 'abstract',
        retmode: 'text'
      });

      return data || null;
    } catch (error) {
      console.error('Failed to fetch abstract:', error);
      return null;
    }
  }

  async getFullArticleDetails(pmids: string[]): Promise<PubMedArticle[]> {
    try {
      const data = await this.makeRequest('efetch.fcgi', {
        id: pmids.join(','),
        rettype: 'xml',
        retmode: 'xml'
      });

      // Note: This would require XML parsing, which is complex
      // For MVP, we'll use the summary data from search results
      return [];
    } catch (error) {
      console.error('Failed to fetch full article details:', error);
      return [];
    }
  }
}

export const pubmedAPI = new PubMedAPI();
