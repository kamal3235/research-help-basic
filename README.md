# Research Help - Academic Research Assistant

A privacy-first, local research assistant built with Next.js to help researchers streamline their workflow with literature search, reference management, and data organization. All your research data stays on your machine.

## Features

### Core Features ✅
- **🔍 Literature Search** - Search PubMed and Google Scholar for academic papers
- **📚 Reference Management** - Save, organize, and manage your research references locally
- **📝 Citation Formatting** - Generate citations in APA, MLA, Chicago, Harvard, and Vancouver styles
- **📁 Export Capabilities** - Export references in BibTeX, JSON, CSV, and formatted text
- **💾 Data Backup/Import** - Full backup and restore capabilities for your research data
- **📱 Offline Support** - Core features work without internet connection
- **🎨 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **🔒 Privacy-First** - All research data stored locally, no external databases
- **⚡ No Authentication** - Start using immediately, no sign-up required

### Coming Soon 🚧
- **📊 Project Management** - Organize research into collaborative projects
- **🤖 AI Research Assistant** - ChatGPT integration for research assistance
- **📈 Data Analysis Tools** - Statistical calculators and visualization
- **🌐 Enhanced Collaboration** - Import/export for team collaboration

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS v4
- **Backend**: Next.js API Routes (for external API proxying)
- **Storage**: Browser localStorage (all data stays local)
- **Authentication**: None required - instant access
- **UI Components**: Heroicons, Headless UI
- **External APIs**: PubMed E-utilities, Google Scholar (mock)
- **Offline**: Service Worker for offline functionality

## Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed

## Getting Started

**No setup required!** This application works immediately without any configuration.

## Getting Started

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd research-help-basic
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

4. **Start researching immediately!**

That's it! No authentication, no database, no configuration needed - everything runs locally in your browser.

## Data Storage

This application is designed with privacy in mind:

- **🔒 Local Storage Only** - All your research data (references, notes, preferences) is stored in your browser's local storage
- **🚫 No External Database** - No research data is sent to external servers
- **🚫 No Authentication** - No sign-up, no accounts, no tracking
- **💾 Full Control** - Export/import your data anytime in multiple formats (JSON, CSV, BibTeX)
- **🔄 Portable** - Take your data anywhere with the export/import feature

## Local Data Structure

Your research data includes:

- **References** - Saved research papers and articles from PubMed and Google Scholar
- **User Preferences** - Citation styles, UI preferences  
- **Search History** - Recent searches (stored locally)
- **Export/Import** - Full backup and restore capabilities

## API Endpoints

### Authentication
- `GET/POST /api/auth/*` - NextAuth.js authentication endpoints

### References
- `GET /api/references` - Fetch user's references
- `POST /api/references` - Save a new reference
- `PUT /api/references/[id]` - Update a reference
- `DELETE /api/references/[id]` - Delete a reference

### Search
- `GET /api/search/pubmed` - Search PubMed literature

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── references/        # Reference management
│   ├── search/            # Literature search
│   └── projects/          # Project management
├── components/            # Reusable React components
├── lib/                   # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Database client
│   ├── pubmed.ts         # PubMed API integration
│   └── citations.ts      # Citation formatting
└── types/                 # TypeScript type definitions
```

## Citation Styles Supported

- **APA** (American Psychological Association)
- **MLA** (Modern Language Association)
- **Chicago** (Chicago Manual of Style)
- **Harvard** (Harvard Referencing System)
- **Vancouver** (Vancouver Referencing System)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Docker

```bash
# Build the image
docker build -t research-help .

# Run the container
docker run -p 3000:3000 research-help
```

## License

MIT License - see LICENSE file for details

## Support

- Documentation: [Link to docs]
- Issues: [GitHub Issues]
- Email: support@research-help.com

## Acknowledgments

- ORCID for providing researcher identity services
- NCBI for PubMed API access
- Next.js team for the excellent framework
- All the researchers who provided feedback during development