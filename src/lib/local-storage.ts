export interface Reference {
  id: string;
  title: string;
  authors: string[];
  journal?: string;
  year?: number;
  doi?: string;
  pmid?: string;
  url?: string;
  abstract?: string;
  keywords: string[];
  citationKey?: string;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SavedUrl {
  id: string;
  title: string;
  url: string;
  description?: string;
  source: 'pubmed' | 'google-scholar' | 'manual' | 'other';
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface DocumentLink {
  id: string;
  name: string;
  path: string; // URL or local file path
  type: 'google-docs' | 'word' | 'pdf' | 'latex' | 'other';
  notes?: string;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  orcidId?: string;
  institution?: string;
  email?: string;
  createdAt: string;
  updatedAt: string;
}

export class LocalStorageManager {
  private static instance: LocalStorageManager;
  
  static getInstance(): LocalStorageManager {
    if (!LocalStorageManager.instance) {
      LocalStorageManager.instance = new LocalStorageManager();
    }
    return LocalStorageManager.instance;
  }

  // References
  getReferences(): Reference[] {
    const data = localStorage.getItem('research-help-references');
    return data ? JSON.parse(data) : [];
  }

  saveReference(reference: Omit<Reference, 'id' | 'createdAt' | 'updatedAt'>): Reference {
    const references = this.getReferences();
    const newReference: Reference = {
      ...reference,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    references.push(newReference);
    localStorage.setItem('research-help-references', JSON.stringify(references));
    return newReference;
  }

  updateReference(id: string, updates: Partial<Reference>): Reference | null {
    const references = this.getReferences();
    const index = references.findIndex(ref => ref.id === id);
    
    if (index === -1) return null;
    
    references[index] = {
      ...references[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    localStorage.setItem('research-help-references', JSON.stringify(references));
    return references[index];
  }

  deleteReference(id: string): boolean {
    const references = this.getReferences();
    const filteredReferences = references.filter(ref => ref.id !== id);
    
    if (filteredReferences.length === references.length) return false;
    
    localStorage.setItem('research-help-references', JSON.stringify(filteredReferences));
    return true;
  }

  // Projects
  getProjects(): Project[] {
    const data = localStorage.getItem('research-help-projects');
    return data ? JSON.parse(data) : [];
  }

  saveProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
    const projects = this.getProjects();
    const newProject: Project = {
      ...project,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    projects.push(newProject);
    localStorage.setItem('research-help-projects', JSON.stringify(projects));
    return newProject;
  }

  updateProject(id: string, updates: Partial<Project>): Project | null {
    const projects = this.getProjects();
    const index = projects.findIndex(proj => proj.id === id);
    
    if (index === -1) return null;
    
    projects[index] = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    localStorage.setItem('research-help-projects', JSON.stringify(projects));
    return projects[index];
  }

  deleteProject(id: string): boolean {
    const projects = this.getProjects();
    const filteredProjects = projects.filter(proj => proj.id !== id);
    
    if (filteredProjects.length === projects.length) return false;
    
    localStorage.setItem('research-help-projects', JSON.stringify(filteredProjects));
    return true;
  }

  // Notes
  getNotes(): Note[] {
    const data = localStorage.getItem('research-help-notes');
    return data ? JSON.parse(data) : [];
  }

  saveNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note {
    const notes = this.getNotes();
    const newNote: Note = {
      ...note,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    notes.push(newNote);
    localStorage.setItem('research-help-notes', JSON.stringify(notes));
    return newNote;
  }

  // Saved URLs
  getSavedUrls(): SavedUrl[] {
    const data = localStorage.getItem('research-help-urls');
    return data ? JSON.parse(data) : [];
  }

  saveUrl(url: Omit<SavedUrl, 'id' | 'createdAt' | 'updatedAt'>): SavedUrl {
    const urls = this.getSavedUrls();
    const newUrl: SavedUrl = {
      ...url,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    urls.push(newUrl);
    localStorage.setItem('research-help-urls', JSON.stringify(urls));
    return newUrl;
  }

  deleteUrl(id: string): boolean {
    const urls = this.getSavedUrls();
    const filtered = urls.filter(url => url.id !== id);
    localStorage.setItem('research-help-urls', JSON.stringify(filtered));
    return true;
  }

  // Document Links
  getDocumentLinks(): DocumentLink[] {
    const data = localStorage.getItem('research-help-documents');
    return data ? JSON.parse(data) : [];
  }

  saveDocumentLink(doc: Omit<DocumentLink, 'id' | 'createdAt' | 'updatedAt'>): DocumentLink {
    const docs = this.getDocumentLinks();
    const newDoc: DocumentLink = {
      ...doc,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    docs.push(newDoc);
    localStorage.setItem('research-help-documents', JSON.stringify(docs));
    return newDoc;
  }

  deleteDocumentLink(id: string): boolean {
    const docs = this.getDocumentLinks();
    const filtered = docs.filter(doc => doc.id !== id);
    localStorage.setItem('research-help-documents', JSON.stringify(filtered));
    return true;
  }

  // User Profile
  getUserProfile(): UserProfile | null {
    const data = localStorage.getItem('research-help-profile');
    return data ? JSON.parse(data) : null;
  }

  saveUserProfile(profile: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>): UserProfile {
    const existingProfile = this.getUserProfile();
    const newProfile: UserProfile = {
      ...profile,
      id: existingProfile?.id || 'user-profile',
      createdAt: existingProfile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem('research-help-profile', JSON.stringify(newProfile));
    return newProfile;
  }

  // Export/Import functionality
  exportAllData() {
    return {
      references: this.getReferences(),
      projects: this.getProjects(),
      notes: this.getNotes(),
      urls: this.getSavedUrls(),
      documents: this.getDocumentLinks(),
      profile: this.getUserProfile(),
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
  }

  importData(data: any): boolean {
    try {
      if (data.references) {
        localStorage.setItem('research-help-references', JSON.stringify(data.references));
      }
      if (data.projects) {
        localStorage.setItem('research-help-projects', JSON.stringify(data.projects));
      }
      if (data.notes) {
        localStorage.setItem('research-help-notes', JSON.stringify(data.notes));
      }
      if (data.urls) {
        localStorage.setItem('research-help-urls', JSON.stringify(data.urls));
      }
      if (data.documents) {
        localStorage.setItem('research-help-documents', JSON.stringify(data.documents));
      }
      if (data.profile) {
        localStorage.setItem('research-help-profile', JSON.stringify(data.profile));
      }
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }

  clearAllData(): void {
    localStorage.removeItem('research-help-references');
    localStorage.removeItem('research-help-projects');
    localStorage.removeItem('research-help-notes');
    localStorage.removeItem('research-help-urls');
    localStorage.removeItem('research-help-documents');
    localStorage.removeItem('research-help-profile');
    localStorage.removeItem('research-help-user');
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export const storage = LocalStorageManager.getInstance();
