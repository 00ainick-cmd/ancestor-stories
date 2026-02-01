export interface Military {
  served: boolean;
  branch?: string;
  unit?: string;
  rank?: string;
  war?: string;
  notes?: string;
}

export interface Ancestor {
  id: string;
  name_full: string;
  name_variations: string[];
  gender: 'male' | 'female';
  birth_year: number | null;
  birth_year_approximate: boolean;
  birth_place: string | null;
  death_year: number | null;
  death_year_approximate: boolean | null;
  death_place: string | null;
  cause_of_death: string | null;
  burial_place: string | null;
  occupation: string[];
  religion: string | null;
  military: Military;
  immigration: string | null;
  spouse_names: string[];
  children_names: string[];
  father_name: string | null;
  mother_name: string | null;
  relationship_to_nick: string;
  family_line: string;
  mayflower_connection: boolean;
  sources: string[];
  notes: string | null;
  historical_context: string[];
  // Extended fields for narratives
  narrative?: string;
  narrative_short?: string;
  accuracy_overall?: number;
}

export interface AncestorMetadata {
  total_ancestors: number;
  generations_documented: number;
  geographic_focus: string[];
  primary_surnames: string[];
  civil_war_veterans: string[];
  research_priorities: string[];
  brick_walls: string[];
  export_date: string;
  source_conversations: string;
}

export interface AncestorData {
  ancestors: Ancestor[];
  metadata: AncestorMetadata;
}

export interface FamilyTreeNode {
  ancestor: Ancestor;
  children?: FamilyTreeNode[];
  spouse?: Ancestor;
  x?: number;
  y?: number;
  generation: number;
}

export interface HistoricalContext {
  era: string;
  year_range: string;
  key_events: string[];
  cost_of_living?: {
    item: string;
    cost: string;
  }[];
  popular_culture?: string[];
  daily_life?: string[];
}
