'use client';

import { useMemo } from 'react';
import AccuracyStars from './AccuracyStars';

interface NarrativeReaderProps {
  narrative: string;
  showAccuracyRatings?: boolean;
}

// Parse narrative markdown into sections
function parseNarrative(narrative: string) {
  const lines = narrative.trim().split('\n');
  const sections: { type: 'heading' | 'subheading' | 'paragraph' | 'separator' | 'accuracy'; content: string; level?: number; rating?: number }[] = [];
  
  let currentParagraph: string[] = [];
  
  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const content = currentParagraph.join(' ').trim();
      if (content) {
        // Check for accuracy rating
        const accuracyMatch = content.match(/^★+☆*\s*\*(.+)\*$/);
        if (accuracyMatch) {
          const stars = content.match(/★/g)?.length || 0;
          sections.push({ type: 'accuracy', content: accuracyMatch[1], rating: stars });
        } else {
          sections.push({ type: 'paragraph', content });
        }
      }
      currentParagraph = [];
    }
  };
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === '') {
      flushParagraph();
      continue;
    }
    
    if (trimmed === '---') {
      flushParagraph();
      sections.push({ type: 'separator', content: '' });
      continue;
    }
    
    if (trimmed.startsWith('## ')) {
      flushParagraph();
      sections.push({ type: 'heading', content: trimmed.slice(3), level: 2 });
      continue;
    }
    
    if (trimmed.startsWith('### ')) {
      flushParagraph();
      sections.push({ type: 'subheading', content: trimmed.slice(4), level: 3 });
      continue;
    }
    
    // Check for standalone accuracy line
    if (/^★+☆*/.test(trimmed)) {
      flushParagraph();
      const stars = trimmed.match(/★/g)?.length || 0;
      const content = trimmed.replace(/^★+☆*\s*\*?/, '').replace(/\*$/, '');
      sections.push({ type: 'accuracy', content, rating: stars });
      continue;
    }
    
    // Check for italic subheading (e.g., *Location — Year*)
    if (/^\*[^*]+\*$/.test(trimmed)) {
      flushParagraph();
      sections.push({ type: 'subheading', content: trimmed.slice(1, -1), level: 3 });
      continue;
    }
    
    currentParagraph.push(trimmed);
  }
  
  flushParagraph();
  return sections;
}

export default function NarrativeReader({ narrative, showAccuracyRatings = true }: NarrativeReaderProps) {
  const sections = useMemo(() => parseNarrative(narrative), [narrative]);
  
  return (
    <article className="narrative-prose max-w-3xl mx-auto">
      {sections.map((section, i) => {
        switch (section.type) {
          case 'heading':
            return (
              <h2 key={i} className="font-display text-2xl md:text-3xl text-archival-navy text-center mt-12 mb-6">
                {section.content}
              </h2>
            );
          
          case 'subheading':
            return (
              <h3 key={i} className="font-display text-lg text-sepia-700 italic text-center mt-8 mb-4">
                {section.content}
              </h3>
            );
          
          case 'separator':
            return (
              <div key={i} className="separator my-10">
                <span className="text-archival-gold">✦</span>
              </div>
            );
          
          case 'accuracy':
            if (!showAccuracyRatings) return null;
            return (
              <div key={i} className="accuracy-badge my-4 mx-auto max-w-fit">
                <AccuracyStars rating={section.rating || 0} size="sm" />
                <span className="text-sepia-600 italic text-xs">{section.content}</span>
              </div>
            );
          
          case 'paragraph':
            return (
              <p key={i} className="text-archival-brown leading-relaxed">
                {section.content}
              </p>
            );
          
          default:
            return null;
        }
      })}
    </article>
  );
}
