'use client';

import Link from 'next/link';
import { Ancestor } from '@/types/ancestor';

interface FamilyTreeProps {
  ancestors: Ancestor[];
}

// Order generations from closest to furthest (for reference)
// const generationOrder = [
//   '2nd great-grandfather',
//   '2nd great-grandmother',
//   '3rd great-grandfather',
//   '3rd great-grandmother',
//   '4th great-grandfather',
//   '4th great-grandmother',
// ];

function getGenerationLevel(relationship: string): number {
  if (relationship.includes('2nd')) return 2;
  if (relationship.includes('3rd')) return 3;
  if (relationship.includes('4th')) return 4;
  return 5;
}

function AncestorNode({ ancestor }: { ancestor: Ancestor }) {
  const lifespan = `${ancestor.birth_year || '?'}–${ancestor.death_year || '?'}`;
  const isMilitary = ancestor.military.served;
  
  return (
    <Link href={`/ancestor/${ancestor.id}`} className="block">
      <div className="archival-card ancestor-card rounded-lg p-4 w-64 group">
        {/* Name and Military Badge */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg text-archival-navy leading-tight group-hover:text-archival-rust transition-colors">
            {ancestor.name_full}
          </h3>
          {isMilitary && (
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-archival-navy/10 flex items-center justify-center" title={`${ancestor.military.branch} - ${ancestor.military.war}`}>
              <svg className="w-3.5 h-3.5 text-archival-navy" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2L3 7v11h14V7l-7-5zm0 2.236L15 8v8H5V8l5-3.764z" clipRule="evenodd"/>
                <path d="M10 6l-3 2.25V13h6V8.25L10 6z"/>
              </svg>
            </span>
          )}
        </div>
        
        {/* Dates */}
        <p className="text-sm text-sepia-700 mb-2">{lifespan}</p>
        
        {/* Location */}
        {ancestor.birth_place && (
          <p className="text-xs text-sepia-600 mb-3 truncate" title={ancestor.birth_place}>
            📍 {ancestor.birth_place.split(',')[0]}
          </p>
        )}
        
        {/* Relationship */}
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-archival-gold font-medium">
            {ancestor.relationship_to_nick}
          </span>
          <span className="text-xs text-sepia-500 uppercase tracking-wide">
            {ancestor.family_line}
          </span>
        </div>
        
        {/* Occupation tags */}
        {ancestor.occupation.length > 0 && (
          <div className="mt-3 pt-3 border-t border-sepia-200/50">
            <div className="flex flex-wrap gap-1.5">
              {ancestor.occupation.slice(0, 2).map((occ, i) => (
                <span key={i} className="text-xs px-2 py-0.5 bg-sepia-100 text-sepia-700 rounded">
                  {occ}
                </span>
              ))}
              {ancestor.occupation.length > 2 && (
                <span className="text-xs px-2 py-0.5 text-sepia-500">
                  +{ancestor.occupation.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function FamilyTree({ ancestors }: FamilyTreeProps) {
  // Get unique generation levels and sort
  const levels = Array.from(new Set(ancestors.map(a => getGenerationLevel(a.relationship_to_nick)))).sort();
  
  return (
    <div className="py-8">
      {levels.map((level, levelIndex) => {
        const levelAncestors = ancestors.filter(a => getGenerationLevel(a.relationship_to_nick) === level);
        const generationLabel = level === 2 ? '2nd Great-Grandparents' : 
                                level === 3 ? '3rd Great-Grandparents' : 
                                level === 4 ? '4th Great-Grandparents' : 
                                `${level}th Generation`;
        
        return (
          <div key={level} className="mb-16 last:mb-0">
            {/* Generation Label */}
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl text-archival-navy mb-2">{generationLabel}</h2>
              <div className="separator">
                <span className="text-archival-gold">✦</span>
              </div>
            </div>
            
            {/* Ancestor Cards */}
            <div className="flex flex-wrap justify-center gap-6">
              {levelAncestors.map(ancestor => (
                <AncestorNode key={ancestor.id} ancestor={ancestor} />
              ))}
            </div>
            
            {/* Connection Line to Next Generation */}
            {levelIndex < levels.length - 1 && (
              <div className="flex justify-center mt-12">
                <div className="w-px h-16 bg-gradient-to-b from-archival-gold/50 to-transparent"></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
