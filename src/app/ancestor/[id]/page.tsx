import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AccuracyStars from '@/components/AccuracyStars';
import NarrativeReader from '@/components/NarrativeReader';
import HistoricalSidebar from '@/components/HistoricalSidebar';
import { ancestors, historicalContexts } from '@/data/ancestors';
import { Ancestor } from '@/types/ancestor';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Generate static paths for all ancestors
export async function generateStaticParams() {
  return ancestors.map((ancestor) => ({
    id: ancestor.id,
  }));
}

// Get historical context for an ancestor
function getHistoricalContext(ancestor: Ancestor) {
  // Map ancestor contexts to our historical data
  if (ancestor.historical_context.includes('Civil War')) {
    return historicalContexts['civil_war_1862'];
  }
  if (ancestor.historical_context.includes('Antebellum South') || ancestor.historical_context.includes('Reconstruction era')) {
    return historicalContexts['reconstruction'];
  }
  if (ancestor.historical_context.includes('Michigan frontier')) {
    return historicalContexts['michigan_frontier'];
  }
  if (ancestor.historical_context.includes('Ohio')) {
    return historicalContexts['ohio_farming'];
  }
  if (ancestor.historical_context.includes('Antebellum Georgia')) {
    return historicalContexts['antebellum_south'];
  }
  // Default
  return historicalContexts['civil_war_1862'];
}

export default async function AncestorPage({ params }: PageProps) {
  const { id } = await params;
  const ancestor = ancestors.find(a => a.id === id);
  
  if (!ancestor) {
    notFound();
  }
  
  const historicalContext = getHistoricalContext(ancestor);
  const hasFullNarrative = !!ancestor.narrative;
  const lifespan = `${ancestor.birth_year || '?'}–${ancestor.death_year || '?'}`;
  
  return (
    <div className="min-h-screen flex flex-col bg-parchment">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-16 md:py-20 bg-gradient-to-b from-archival-navy via-archival-navy to-archival-brown overflow-hidden">
          {/* Texture overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}></div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Family Line Badge */}
            <div className="inline-block px-4 py-1 bg-archival-gold/20 rounded-full mb-6">
              <span className="text-xs uppercase tracking-widest text-archival-gold font-semibold">
                {ancestor.family_line} Line
              </span>
            </div>
            
            {/* Name */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
              {ancestor.name_full}
            </h1>
            
            {/* Dates */}
            <p className="text-xl md:text-2xl text-sepia-300 font-serif mb-6">
              {lifespan}
            </p>
            
            {/* Relationship */}
            <p className="text-sm uppercase tracking-widest text-archival-gold mb-8">
              {ancestor.relationship_to_nick}
            </p>
            
            {/* Quick Facts */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {ancestor.birth_place && (
                <QuickFact icon="📍" label="Born" value={ancestor.birth_place.split(',').slice(0, 2).join(', ')} />
              )}
              {ancestor.military.served && (
                <QuickFact icon="⚔️" label="Service" value={`${ancestor.military.branch}`} />
              )}
              {ancestor.occupation.length > 0 && (
                <QuickFact icon="💼" label="Occupation" value={ancestor.occupation[0]} />
              )}
            </div>
          </div>
        </section>
        
        {/* Accuracy Overview */}
        <section className="py-6 bg-sepia-100 border-b border-sepia-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4">
              <span className="text-sm text-sepia-600">Overall Accuracy:</span>
              <AccuracyStars rating={ancestor.accuracy_overall || 4} showLabel size="md" />
            </div>
          </div>
        </section>
        
        {/* Main Content */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-3 lg:gap-12">
              {/* Narrative Content */}
              <div className="lg:col-span-2">
                {hasFullNarrative ? (
                  <NarrativeReader narrative={ancestor.narrative!} />
                ) : (
                  <div className="narrative-prose max-w-3xl mx-auto">
                    {/* Short narrative for ancestors without full stories */}
                    <div className="separator mb-10">
                      <span className="text-archival-gold">✦</span>
                    </div>
                    
                    <p className="text-lg leading-relaxed text-archival-brown first-letter:text-5xl first-letter:font-display first-letter:text-archival-navy first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                      {ancestor.narrative_short}
                    </p>
                    
                    <div className="separator my-10">
                      <span className="text-archival-gold">✦</span>
                    </div>
                    
                    {/* Additional Details */}
                    <div className="bg-sepia-50 rounded-lg p-6 mt-8">
                      <h3 className="font-display text-xl text-archival-navy mb-4">What We Know</h3>
                      
                      {ancestor.notes && (
                        <p className="text-sepia-700 mb-4">{ancestor.notes}</p>
                      )}
                      
                      {ancestor.military.served && ancestor.military.notes && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-archival-navy mb-2">Military Service</h4>
                          <p className="text-sm text-sepia-700">{ancestor.military.notes}</p>
                        </div>
                      )}
                      
                      {ancestor.sources.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-archival-navy mb-2">Sources</h4>
                          <ul className="text-xs text-sepia-600 space-y-1">
                            {ancestor.sources.map((source, i) => (
                              <li key={i}>• {source}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    
                    {/* Call to action for full narrative */}
                    <div className="text-center mt-12 p-8 bg-gradient-to-b from-sepia-50 to-parchment rounded-lg border border-sepia-200">
                      <p className="text-sm text-sepia-600 mb-3">Full narrative coming soon</p>
                      <p className="text-xs text-sepia-500 italic">
                        This ancestor&apos;s full Ken Burns-style story is being researched and written.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Sidebar */}
              <div className="mt-12 lg:mt-0">
                {/* Historical Context */}
                <div className="sticky top-8">
                  <HistoricalSidebar context={historicalContext} />
                  
                  {/* Family Connections */}
                  <div className="mt-8 archival-card rounded-lg p-6">
                    <h3 className="font-display text-lg text-archival-navy mb-4">Family Connections</h3>
                    
                    {ancestor.father_name && (
                      <div className="mb-3">
                        <span className="text-xs uppercase tracking-wider text-sepia-500">Father</span>
                        <p className="text-sm text-archival-brown">{ancestor.father_name}</p>
                      </div>
                    )}
                    
                    {ancestor.mother_name && (
                      <div className="mb-3">
                        <span className="text-xs uppercase tracking-wider text-sepia-500">Mother</span>
                        <p className="text-sm text-archival-brown">{ancestor.mother_name}</p>
                      </div>
                    )}
                    
                    {ancestor.spouse_names.length > 0 && (
                      <div className="mb-3">
                        <span className="text-xs uppercase tracking-wider text-sepia-500">
                          {ancestor.spouse_names.length > 1 ? 'Spouses' : 'Spouse'}
                        </span>
                        {ancestor.spouse_names.map((spouse, i) => (
                          <p key={i} className="text-sm text-archival-brown">{spouse}</p>
                        ))}
                      </div>
                    )}
                    
                    {ancestor.children_names.length > 0 && (
                      <div>
                        <span className="text-xs uppercase tracking-wider text-sepia-500">Children</span>
                        <p className="text-sm text-archival-brown">
                          {ancestor.children_names.length} known: {ancestor.children_names.slice(0, 3).join(', ')}
                          {ancestor.children_names.length > 3 && ` and ${ancestor.children_names.length - 3} more`}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

function QuickFact({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-sepia-200">
      <span className="text-lg">{icon}</span>
      <div className="text-left">
        <span className="text-xs uppercase tracking-wider text-sepia-400 block">{label}</span>
        <span className="text-sm">{value}</span>
      </div>
    </div>
  );
}
