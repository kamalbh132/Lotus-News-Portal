//types.ts
export interface NewsItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category: string;
  authorId: string;
  user: { name?: string; email: string };
  createdAt: string;
}

export interface WeatherItem {
  id: number;
  location: string;
  icon: string;
  temp: number;
  condition: string;
  createdAt: string;
}
