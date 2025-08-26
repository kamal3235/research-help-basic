import { NextRequest, NextResponse } from 'next/server';
import { pubmedAPI } from '@/lib/pubmed';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const retmax = parseInt(searchParams.get('retmax') || '20');
    const retstart = parseInt(searchParams.get('retstart') || '0');

    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter "q" is required' },
        { status: 400 }
      );
    }

    const results = await pubmedAPI.search(query, retmax, retstart);
    
    return NextResponse.json(results);
  } catch (error) {
    console.error('PubMed search API error:', error);
    return NextResponse.json(
      { error: 'Failed to search PubMed. Please try again.' },
      { status: 500 }
    );
  }
}
