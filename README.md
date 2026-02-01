# Ancestor Stories

> *A Ken Burns Documentary for Your Family*

A beautiful web application that transforms genealogy data into compelling documentary-style narratives. Built with Next.js 14, Tailwind CSS, and designed with the aesthetic of Ken Burns documentaries in mind.

![Ancestor Stories](./docs/preview.png)

## ✨ Features

- **Interactive Family Tree** - Visual family tree with clickable ancestor cards
- **Ken Burns Narratives** - Documentary-style storytelling for each ancestor
- **Accuracy Ratings** - ★★★★★ system showing source reliability
- **Historical Context** - Era-specific information (costs, culture, daily life)
- **Responsive Design** - Beautiful on desktop and mobile
- **Archival Aesthetic** - Sepia tones, elegant typography, documentary feel

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to the app directory
cd /home/ubuntu/clawd/ancestor-stories/app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page with family tree
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles (Ken Burns aesthetic)
│   ├── not-found.tsx         # 404 page
│   └── ancestor/
│       └── [id]/
│           └── page.tsx      # Ancestor detail page
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Site footer
│   ├── FamilyTree.tsx        # Interactive family tree
│   ├── AccuracyStars.tsx     # ★★★★★ rating component
│   ├── NarrativeReader.tsx   # Ken Burns narrative display
│   └── HistoricalSidebar.tsx # Era context sidebar
├── data/
│   └── ancestors.ts          # Ancestor data and narratives
└── types/
    └── ancestor.ts           # TypeScript types
```

## 📖 Ancestors Documented

| Name | Dates | Relationship | Notable |
|------|-------|--------------|---------|
| Byron E. Hess | 1836–1906 | 2nd great-grandfather | Union officer, lost arm at Groveton, became physician |
| Andrew Jackson Crawley | 1836–1910 | 3rd great-grandfather | Confederate soldier, illiterate sharecropper |
| Dioclesian Hess | 1809–1851 | 3rd great-grandfather | Named for Roman emperor, died young |
| Lydia Ann Gaylord | 1817–1886 | 3rd great-grandmother | Widowed at 34, raised family alone |
| Joshua Brown | 1826–1896 | 3rd great-grandfather | Ohio farmer, drafted but never served |
| Nancy Ellen Chaney | 1825–1896 | 3rd great-grandmother | 47 years of "keeping house" |
| Ginithan Crawley | 1795–? | 4th great-grandfather | Georgia militia, slaveholder |

## 🎨 Design Philosophy

The design is inspired by Ken Burns documentaries:

- **Typography**: Playfair Display for headlines, Georgia for narratives
- **Colors**: Sepia tones, parchment backgrounds, archival browns
- **Tone**: Reverent, dignified, letting the facts breathe
- **Accuracy**: Every claim rated by source reliability

## 📊 Accuracy Rating System

| Rating | Meaning |
|--------|---------|
| ★★★★★ | Primary sources (military records, death certificates) |
| ★★★★☆ | Well documented (multiple secondary sources) |
| ★★★☆☆ | Period typical (supported by historical patterns) |
| ★★☆☆☆ | Reasonable inference (no direct documentation) |
| ★☆☆☆☆ | Speculative (included for narrative completeness) |

## 🔧 Customization

### Adding New Ancestors

Edit `src/data/ancestors.ts` to add new ancestors:

```typescript
{
  id: "unique_id",
  name_full: "Full Name",
  birth_year: 1850,
  // ... other fields
  narrative_short: "A short Ken Burns-style paragraph...",
  accuracy_overall: 4
}
```

### Adding Full Narratives

For ancestors with complete narratives, add the `narrative` field with markdown content.

### Historical Contexts

Add new era contexts in `src/data/ancestors.ts` under `historicalContexts`.

## 📚 Source Data

Ancestor data sourced from:
- `/home/ubuntu/clawd/ancestor-stories/data/ancestors.json`
- Death certificates, military records, census data
- Family histories and biographical sketches

## 🙏 Credits

- Design inspired by Ken Burns documentaries
- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)
- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [Source Sans Pro](https://fonts.google.com/specimen/Source+Sans+Pro)

---

*"The past is never dead. It's not even past."* — William Faulkner
