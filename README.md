# Research Help - Academic Research Assistant

A comprehensive web application built with Next.js to help researchers streamline their workflow with literature search, reference management, and collaboration tools.

## Features

### MVP Features ✅
- **ORCID Authentication** - Secure login with your academic identity
- **Literature Search** - Search PubMed for academic papers and research articles
- **Reference Management** - Save, organize, and manage your research references
- **Citation Formatting** - Generate citations in APA, MLA, Chicago, Harvard, and Vancouver styles
- **Export Capabilities** - Export references in BibTeX format and copy formatted citations
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

### Coming Soon 🚧
- **Project Management** - Organize research into collaborative projects
- **Google Scholar Integration** - Extended literature search capabilities
- **AI Research Assistant** - ChatGPT integration for research assistance
- **Data Analysis Tools** - Statistical calculators and visualization
- **Advanced Collaboration** - Team features and sharing capabilities

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js with ORCID OAuth
- **UI Components**: Heroicons, Headless UI
- **External APIs**: PubMed E-utilities

## Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- PostgreSQL database (local or hosted)
- ORCID OAuth application credentials

## Environment Setup

1. Copy the environment template:
   ```bash
   cp env.example .env.local
   ```

2. Fill in your environment variables in `.env.local`:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/research_help_db"

   # NextAuth.js
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here

   # ORCID OAuth (Register at https://orcid.org/developer-tools)
   ORCID_CLIENT_ID=your-orcid-client-id
   ORCID_CLIENT_SECRET=your-orcid-client-secret
   ```

## Getting Started

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd research-help-basic
   npm install
   ```

2. **Set up the database:**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run database migrations
   npx prisma migrate dev --name init

   # (Optional) Seed the database
   npx prisma db seed
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## ORCID OAuth Setup

To enable ORCID authentication:

1. Visit [ORCID Developer Tools](https://orcid.org/developer-tools)
2. Register for a developer account
3. Create a new OAuth application
4. Set the redirect URI to: `http://localhost:3000/api/auth/callback/orcid`
5. Copy the Client ID and Client Secret to your `.env.local`

## Database Schema

The application uses these main entities:

- **User** - ORCID-authenticated researchers
- **Reference** - Saved research papers and articles
- **Project** - Research project organization (coming soon)
- **Note** - Project notes and annotations (coming soon)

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