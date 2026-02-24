// Article Type Definitions

export interface Article {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  source: string;
  category: Category;
  publishedAt: string;
}

export type Category = 'AI' | 'Robotics';

export type RootStackParamList = {
  HomeTabs: undefined;
  ArticleDetail: { article: Article };
};

export type TopTabParamList = {
  AI: undefined;
  Robotics: undefined;
};

