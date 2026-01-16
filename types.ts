
export interface GenerationState {
  originalImage: string | null;
  resultImage: string | null;
  prompt: string;
  status: 'idle' | 'processing' | 'completed' | 'error';
  errorMessage?: string;
}

export interface LandscapingProject {
  id: string;
  name: string;
  beforeUrl: string;
  afterUrl: string;
  description: string;
  timestamp: number;
}
