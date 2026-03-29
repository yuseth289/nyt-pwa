export interface Book {
  rank: number;
  rankLastWeek: number;
  weeksOnList: number;
  title: string;
  description: string;
  author: string;
  contributor: string;
  publisher: string;
  primaryIsbn10: string;
  primaryIsbn13: string;
  bookImage: string | null;
  amazonUrl: string | null;
  buyLinks: BuyLink[];
}

export interface BuyLink {
  name: string;
  url: string;
}

export interface BooksListResponse {
  listName: string;
  displayName: string;
  bestsellersDate: string;
  publishedDate: string;
  books: Book[];
}

export interface ListOption {
  listName: string;
  displayName: string;
  newestPublishedDate?: string;
  oldestPublishedDate?: string;
  updated?: string;
}

export interface NytApiResponse<T> {
  status: string;
  copyright: string;
  num_results?: number;
  results: T;
}
