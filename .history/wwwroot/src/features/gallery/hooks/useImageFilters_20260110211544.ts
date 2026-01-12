import { useState, useMemo } from 'react';
import { Image, Tag } from '../../../types/image-types';
import { FilterState } from '../../../types/filter-types';

export const useImageFilters = (allImages: Image[]) => {
  const [filters, setFilters] = useState<FilterState>({
    selectedTags: [],
    minSizeMB: '',
    maxSizeMB: '',
    minWidth: '',
    maxWidth: '',
    minHeight: '',
    maxHeight: ''
  });

  // Action: Add a tag (prevent duplicates)
  const addTagFilter = (tag: Tag) => {
    setFilters(prev => {
      if (prev.selectedTags.find(t => t.id === tag.id)) return prev;
      return { ...prev, selectedTags: [...prev.selectedTags, tag] };
    });
  };

  // Action: Remove a tag
  const removeTagFilter = (tagId: number) => {
    setFilters(prev => ({
      ...prev,
      selectedTags: prev.selectedTags.filter(t => t.id !== tagId)
    }));
  };

  // Action: Update numeric inputs
  const updateFilter = (key: keyof FilterState, value: string | number) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Action: Reset
  const resetFilters = () => {
    setFilters({
      selectedTags: [],
      minSizeMB: '',
      maxSizeMB: '',
      minWidth: '',
      maxWidth: '',
      minHeight: '',
      maxHeight: ''
    });
  };

  // Logic: The "Additive" Filter Engine
  const filteredImages = useMemo(() => {
    return allImages.filter(image => {
      // 1. Tag Filter (MUST match ALL selected tags)
      if (filters.selectedTags.length > 0) {
        // Safe cast because your Service ensures tags are Objects
        const imageTags = image.tags as Tag[];
        const hasAllTags = filters.selectedTags.every(selTag => 
          imageTags.some(imgTag => imgTag.id === selTag.id)
        );
        if (!hasAllTags) return false;
      }

      // 2. File Size (MB)
      if (filters.minSizeMB !== '' && image.file.sizeMB < Number(filters.minSizeMB)) return false;
      if (filters.maxSizeMB !== '' && image.file.sizeMB > Number(filters.maxSizeMB)) return false;

      // 3. Dimensions
      if (filters.minWidth !== '' && image.dimensions.width < Number(filters.minWidth)) return false;
      if (filters.maxWidth !== '' && image.dimensions.width > Number(filters.maxWidth)) return false;
      if (filters.minHeight !== '' && image.dimensions.height < Number(filters.minHeight)) return false;
      if (filters.maxHeight !== '' && image.dimensions.height > Number(filters.maxHeight)) return false;

      return true;
    });
  }, [allImages, filters]);

  return { filters, filteredImages, addTagFilter, removeTagFilter, updateFilter, resetFilters };
};