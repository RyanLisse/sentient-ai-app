export interface MoodEntry {
  id?: string;
  mood_text?: string | null;
  mood_color?: string | null;
  energy_level?: number | null;
  created_at?: string;
}

export interface MeditationSessionSummary {
  id: string;
  completed: boolean;
  session_duration: number;
  ai_model: string | null;
}
