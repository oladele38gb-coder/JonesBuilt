export interface ServiceItem {
  id: string;
  title: string;
  category: 'fix' | 'pergolas' | 'cladding' | 'decks' | 'maintenance';
  image: string;
  features: string[];
  description: string;
  longDescription: string;
}

export interface ReviewItem {
  id: string;
  clientName: string;
  company: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface StepItem {
  id: number;
  icon: 'chat' | 'search' | 'sliders' | 'document' | 'handshake';
  title: string;
  description: string;
}
