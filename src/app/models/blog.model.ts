export interface BlogPost {
  id: number;
  title: string;
  content: string;
  category: BlogPostCategory;
  createdAt: string;
  imageUrl?: string;
}

export enum BlogPostCategory {
  WORKOUT = 'WORKOUT',
  RECIPE = 'RECIPE',
  SUCCESS_STORY = 'SUCCESS_STORY'
}

export interface BlogPostRequest {
  title: string;
  content: string;
  category: BlogPostCategory;
  imageFile?: File;
}