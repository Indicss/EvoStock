export type CategoryKey = 'running' | 'basketball' | 'training' | 'lifestyle';

export type Category = {
  key: CategoryKey;
  title: string;
  imageUrl: string;
};
