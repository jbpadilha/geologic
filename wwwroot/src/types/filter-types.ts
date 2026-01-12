import { Tag } from './image-types';

export interface FilterState {
  selectedTags: Tag[];
  minSizeMB: number | '';
  maxSizeMB: number | '';
  minWidth: number | '';
  maxWidth: number | '';
  minHeight: number | '';
  maxHeight: number | '';
}