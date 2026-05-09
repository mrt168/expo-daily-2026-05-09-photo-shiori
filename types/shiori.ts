export interface Shiori {
  id: string;
  imageUri: string;
  isSample?: boolean;
  comment: string;
  bookTitle: string;
  createdAt: number;
}

export interface ShioriContextValue {
  shioris: Shiori[];
  recentBookTitles: string[];
  hydrated: boolean;
  addShiori: (input: { imageUri: string; comment: string; bookTitle: string }) => Promise<void>;
  deleteShiori: (id: string) => Promise<void>;
  hydrate: () => Promise<void>;
}

export interface MonthBucket {
  year: number;
  month: number;
  count: number;
  shioris: Shiori[];
}

export interface BookBucket {
  bookTitle: string;
  count: number;
  shioris: Shiori[];
}
