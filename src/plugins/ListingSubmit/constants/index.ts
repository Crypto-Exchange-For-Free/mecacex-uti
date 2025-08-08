import { KeyLanguage } from 'translations';

export interface Child {
  title: KeyLanguage;
  type: 'list' | 'default' | 'link';
  description?: KeyLanguage;
  list?: KeyLanguage[];
  ref?: string;
}

export interface ListingMock {
  children: Child[];
}

