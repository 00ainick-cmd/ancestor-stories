import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FamilyTree from '@/components/FamilyTree';
import { ancestors } from '@/data/ancestors';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233d2b1f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Decorative element */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-archival-gold to-transparent"></div>
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-archival-navy mb-6 leading-tight">
              The Stories of Those<br />Who Came Before
            </h1>
            
            <p className="text-lg md:text-xl text-sepia-700 max-w-2xl mx-auto leading-relaxed font-serif">
              Every ancestor lived a life full of choices, challenges, and moments that echo through generations. 
              These are their stories, told in the tradition of Ken Burns — with reverence, truth, and the 
              understanding that the past is never truly past.
            </p>
            
            {/* Decorative separator */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <div className="w-24 h-px bg-gradient-to-r from-transparent to-archival-gold/50"></div>
              <span className="text-archival-gold text-xl">✦</span>
              <div className="w-24 h-px bg-gradient-to-l from-transparent to-archival-gold/50"></div>
            </div>
          </div>
        </section>
        
        {/* Family Lines Legend */}
        <section className="py-8 border-y border-sepia-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              <FamilyLineBadge name="HESS" description="Michigan → Civil War → Medicine" />
              <FamilyLineBadge name="BROWN" description="Ohio Hill Country" />
              <FamilyLineBadge name="CRAWLEY" description="Georgia → Confederate → Sharecropping" />
              <FamilyLineBadge name="CHANEY" description="Ohio Farming" />
            </div>
          </div>
        </section>
        
        {/* Stats Bar */}
        <section className="py-6 bg-archival-navy/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
              <StatItem number="7" label="Ancestors Documented" />
              <StatItem number="4" label="Family Lines" />
              <StatItem number="3" label="Civil War Veterans" />
              <StatItem number="111" label="Years Spanned" subtext="1795–1906" />
            </div>
          </div>
        </section>
        
        {/* Family Tree Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl text-archival-navy mb-4">Your Family Tree</h2>
              <p className="text-sepia-600 max-w-xl mx-auto">
                Click any ancestor to read their story. Each life is a chapter in the larger 
                narrative that eventually led to you.
              </p>
            </div>
            
            <FamilyTree ancestors={ancestors} />
          </div>
        </section>
        
        {/* Featured Ancestor */}
        <section className="py-16 bg-gradient-to-b from-parchment to-sepia-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs uppercase tracking-widest text-archival-gold font-semibold">
              Featured Story
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-archival-navy mt-4 mb-6">
              Byron E. Hess
            </h2>
            <p className="text-xl text-sepia-700 font-serif italic leading-relaxed max-w-2xl mx-auto mb-8">
              &ldquo;He was a teacher who became a soldier. A soldier who became an amputee. 
              An amputee who became a doctor. A divorcee who became a husband again.&rdquo;
            </p>
            <a 
              href="/ancestor/hess_byron_e" 
              className="btn-archival inline-block rounded"
            >
              Read His Story
            </a>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

function FamilyLineBadge({ name, description }: { name: string; description: string }) {
  return (
    <div className="text-center">
      <span className="text-sm font-semibold text-archival-navy tracking-wide">{name}</span>
      <p className="text-xs text-sepia-500 mt-0.5">{description}</p>
    </div>
  );
}

function StatItem({ number, label, subtext }: { number: string; label: string; subtext?: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-archival-navy">{number}</div>
      <div className="text-xs uppercase tracking-wider text-sepia-600">{label}</div>
      {subtext && <div className="text-xs text-sepia-400 mt-0.5">{subtext}</div>}
    </div>
  );
}
