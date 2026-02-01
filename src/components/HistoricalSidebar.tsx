'use client';

import { HistoricalContext } from '@/types/ancestor';

interface HistoricalSidebarProps {
  context: HistoricalContext;
}

export default function HistoricalSidebar({ context }: HistoricalSidebarProps) {
  return (
    <aside className="historical-sidebar rounded-lg p-6">
      {/* Era Header */}
      <div className="mb-6">
        <h3 className="font-display text-xl text-archival-navy mb-1">{context.era}</h3>
        <p className="text-sm text-sepia-600">{context.year_range}</p>
      </div>
      
      {/* Key Events */}
      <div className="mb-6">
        <h4 className="text-xs uppercase tracking-wider text-archival-gold font-semibold mb-3">
          Key Events
        </h4>
        <ul className="space-y-2">
          {context.key_events.map((event, i) => (
            <li key={i} className="text-sm text-archival-brown flex items-start gap-2">
              <span className="text-archival-gold mt-1">•</span>
              <span>{event}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Cost of Living */}
      {context.cost_of_living && context.cost_of_living.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs uppercase tracking-wider text-archival-gold font-semibold mb-3">
            What Things Cost
          </h4>
          <div className="space-y-2">
            {context.cost_of_living.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-sepia-700">{item.item}</span>
                <span className="text-archival-brown font-medium">{item.cost}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Popular Culture */}
      {context.popular_culture && context.popular_culture.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs uppercase tracking-wider text-archival-gold font-semibold mb-3">
            Popular Culture
          </h4>
          <div className="flex flex-wrap gap-2">
            {context.popular_culture.map((item, i) => (
              <span key={i} className="text-xs px-2 py-1 bg-sepia-100 text-sepia-700 rounded">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Daily Life */}
      {context.daily_life && context.daily_life.length > 0 && (
        <div>
          <h4 className="text-xs uppercase tracking-wider text-archival-gold font-semibold mb-3">
            Daily Life
          </h4>
          <ul className="space-y-2">
            {context.daily_life.map((item, i) => (
              <li key={i} className="text-sm text-sepia-700 flex items-start gap-2">
                <span className="text-archival-gold mt-0.5">―</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
