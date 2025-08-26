export interface Reference {
  id: string;
  title: string;
  authors: string[];
  journal?: string;
  year?: number;
  doi?: string;
  pmid?: string;
  url?: string;
}

export type CitationStyle = 'APA' | 'MLA' | 'Chicago' | 'Harvard' | 'Vancouver';

export class CitationFormatter {
  static formatAPA(ref: Reference): string {
    const authors = this.formatAuthorsAPA(ref.authors);
    const year = ref.year || 'n.d.';
    const title = ref.title.endsWith('.') ? ref.title : `${ref.title}.`;
    
    let citation = `${authors} (${year}). ${title}`;
    
    if (ref.journal) {
      citation += ` *${ref.journal}*`;
    }
    
    if (ref.doi) {
      citation += ` https://doi.org/${ref.doi}`;
    } else if (ref.url) {
      citation += ` ${ref.url}`;
    }
    
    return citation;
  }

  static formatMLA(ref: Reference): string {
    const authors = this.formatAuthorsMLA(ref.authors);
    const title = `"${ref.title.replace(/\.$/, '')}"`;
    
    let citation = `${authors} ${title}`;
    
    if (ref.journal) {
      citation += ` *${ref.journal}*`;
    }
    
    if (ref.year) {
      citation += `, ${ref.year}`;
    }
    
    if (ref.doi) {
      citation += `, https://doi.org/${ref.doi}`;
    } else if (ref.url) {
      citation += `, ${ref.url}`;
    }
    
    citation += '.';
    return citation;
  }

  static formatChicago(ref: Reference): string {
    const authors = this.formatAuthorsChicago(ref.authors);
    const title = `"${ref.title.replace(/\.$/, '')}"`;
    
    let citation = `${authors} ${title}`;
    
    if (ref.journal) {
      citation += ` *${ref.journal}*`;
    }
    
    if (ref.year) {
      citation += ` (${ref.year})`;
    }
    
    if (ref.doi) {
      citation += `. https://doi.org/${ref.doi}`;
    } else if (ref.url) {
      citation += `. ${ref.url}`;
    } else {
      citation += '.';
    }
    
    return citation;
  }

  static formatHarvard(ref: Reference): string {
    const authors = this.formatAuthorsHarvard(ref.authors);
    const year = ref.year || 'n.d.';
    const title = `'${ref.title.replace(/\.$/, '')}'`;
    
    let citation = `${authors} ${year}, ${title}`;
    
    if (ref.journal) {
      citation += `, *${ref.journal}*`;
    }
    
    if (ref.doi) {
      citation += `, available at: https://doi.org/${ref.doi}`;
    } else if (ref.url) {
      citation += `, available at: ${ref.url}`;
    }
    
    citation += '.';
    return citation;
  }

  static formatVancouver(ref: Reference): string {
    const authors = this.formatAuthorsVancouver(ref.authors);
    const title = ref.title.replace(/\.$/, '');
    
    let citation = `${authors} ${title}.`;
    
    if (ref.journal) {
      citation += ` ${ref.journal}`;
    }
    
    if (ref.year) {
      citation += `. ${ref.year}`;
    }
    
    if (ref.doi) {
      citation += `. doi: ${ref.doi}`;
    } else if (ref.url) {
      citation += `. Available from: ${ref.url}`;
    }
    
    return citation;
  }

  static format(ref: Reference, style: CitationStyle): string {
    switch (style) {
      case 'APA':
        return this.formatAPA(ref);
      case 'MLA':
        return this.formatMLA(ref);
      case 'Chicago':
        return this.formatChicago(ref);
      case 'Harvard':
        return this.formatHarvard(ref);
      case 'Vancouver':
        return this.formatVancouver(ref);
      default:
        return this.formatAPA(ref);
    }
  }

  private static formatAuthorsAPA(authors: string[]): string {
    if (authors.length === 0) return 'Anonymous';
    if (authors.length === 1) return this.formatAuthorLastFirst(authors[0]);
    if (authors.length === 2) {
      return `${this.formatAuthorLastFirst(authors[0])} & ${this.formatAuthorLastFirst(authors[1])}`;
    }
    if (authors.length <= 20) {
      const formatted = authors.slice(0, -1).map(a => this.formatAuthorLastFirst(a)).join(', ');
      return `${formatted}, & ${this.formatAuthorLastFirst(authors[authors.length - 1])}`;
    }
    // More than 20 authors
    const formatted = authors.slice(0, 19).map(a => this.formatAuthorLastFirst(a)).join(', ');
    return `${formatted}, ... ${this.formatAuthorLastFirst(authors[authors.length - 1])}`;
  }

  private static formatAuthorsMLA(authors: string[]): string {
    if (authors.length === 0) return 'Anonymous.';
    if (authors.length === 1) return `${this.formatAuthorLastFirst(authors[0])}.`;
    if (authors.length === 2) {
      return `${this.formatAuthorLastFirst(authors[0])}, and ${authors[1]}.`;
    }
    return `${this.formatAuthorLastFirst(authors[0])}, et al.`;
  }

  private static formatAuthorsChicago(authors: string[]): string {
    if (authors.length === 0) return 'Anonymous.';
    if (authors.length === 1) return `${this.formatAuthorLastFirst(authors[0])}.`;
    if (authors.length === 2) {
      return `${this.formatAuthorLastFirst(authors[0])}, and ${authors[1]}.`;
    }
    if (authors.length === 3) {
      return `${this.formatAuthorLastFirst(authors[0])}, ${authors[1]}, and ${authors[2]}.`;
    }
    return `${this.formatAuthorLastFirst(authors[0])}, et al.`;
  }

  private static formatAuthorsHarvard(authors: string[]): string {
    if (authors.length === 0) return 'Anonymous';
    if (authors.length === 1) return this.formatAuthorLastFirst(authors[0]);
    if (authors.length === 2) {
      return `${this.formatAuthorLastFirst(authors[0])} & ${this.formatAuthorLastFirst(authors[1])}`;
    }
    return `${this.formatAuthorLastFirst(authors[0])} et al.`;
  }

  private static formatAuthorsVancouver(authors: string[]): string {
    if (authors.length === 0) return 'Anonymous.';
    if (authors.length <= 6) {
      return authors.map(a => this.formatAuthorLastFirst(a)).join(', ') + '.';
    }
    return authors.slice(0, 6).map(a => this.formatAuthorLastFirst(a)).join(', ') + ', et al.';
  }

  private static formatAuthorLastFirst(name: string): string {
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0];
    
    const lastName = parts[parts.length - 1];
    const firstNames = parts.slice(0, -1).join(' ');
    
    // Convert first names to initials
    const initials = firstNames
      .split(' ')
      .map(n => n.charAt(0).toUpperCase() + '.')
      .join(' ');
    
    return `${lastName}, ${initials}`;
  }

  static exportBibTeX(references: Reference[]): string {
    return references.map(ref => this.formatBibTeX(ref)).join('\n\n');
  }

  private static formatBibTeX(ref: Reference): string {
    const key = this.generateBibTeXKey(ref);
    const authors = ref.authors.join(' and ');
    
    let bibTeX = `@article{${key},\n`;
    bibTeX += `  title={${ref.title.replace(/\.$/, '')}},\n`;
    bibTeX += `  author={${authors}},\n`;
    
    if (ref.journal) {
      bibTeX += `  journal={${ref.journal}},\n`;
    }
    
    if (ref.year) {
      bibTeX += `  year={${ref.year}},\n`;
    }
    
    if (ref.doi) {
      bibTeX += `  doi={${ref.doi}},\n`;
    }
    
    if (ref.url) {
      bibTeX += `  url={${ref.url}},\n`;
    }
    
    bibTeX += '}';
    return bibTeX;
  }

  private static generateBibTeXKey(ref: Reference): string {
    const firstAuthor = ref.authors[0] || 'Anonymous';
    const lastName = firstAuthor.split(' ').pop() || 'Unknown';
    const year = ref.year || new Date().getFullYear();
    const titleWord = ref.title.split(' ')[0].replace(/[^a-zA-Z]/g, '').toLowerCase();
    
    return `${lastName.toLowerCase()}${year}${titleWord}`;
  }
}
