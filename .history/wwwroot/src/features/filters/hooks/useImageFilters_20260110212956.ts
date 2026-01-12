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

  // Preventive check to avoid duplicates
  const addTagFilter = (tag: Tag) => {
    setFilters(prev => {
      if (prev.selectedTags.find(t => t.id === tag.id)) return prev;
      return { ...prev, selectedTags: [...prev.selectedTags, tag] };
    });
  };

  const removeTagFilter = (tagId: number) => {
    setFilters(prev => ({
      ...prev,
      selectedTags: prev.selectedTags.filter(t => t.id !== tagId)
    }));
  };

  const updateFilter = (key: keyof FilterState, value: string | number) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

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

  // useMemo to optimize filtering performance and avoid unnecessary recalculations
  const filteredImages = useMemo(() => {

    // Pre-calculate selected tag IDs for faster lookup
    const selectedTagIds = new Set(filters.selectedTags.map(t => t.id));
    const hasTagFilter = selectedTagIds.size > 0;
    
    return allImages.filter(image => {
      if (hasTagFilter) {
        let matchCount = 0;
        for (const tag of image.tags) {
          if (typeof tag === 'object' && selectedTagIds.has(tag.id)) {
            matchCount++;
          }
        }
        if (matchCount < selectedTagIds.size) return false;
      }
      if (filters.selectedTags.length > 0) {
        const imageTags = image.tags as Tag[];
        const hasAllTags = filters.selectedTags.every(selTag => 
          imageTags.some(imgTag => imgTag.id === selTag.id)
        );
        if (!hasAllTags) return false;
      }

      if (filters.minSizeMB !== '' && image.file.sizeMB < Number(filters.minSizeMB)) return false;
      if (filters.maxSizeMB !== '' && image.file.sizeMB > Number(filters.maxSizeMB)) return false;

      if (filters.minWidth !== '' && image.dimensions.width < Number(filters.minWidth)) return false;
      if (filters.maxWidth !== '' && image.dimensions.width > Number(filters.maxWidth)) return false;
      if (filters.minHeight !== '' && image.dimensions.height < Number(filters.minHeight)) return false;
      if (filters.maxHeight !== '' && image.dimensions.height > Number(filters.maxHeight)) return false;

      return true;
    });
  }, [allImages, filters]);

  return { filters, filteredImages, addTagFilter, removeTagFilter, updateFilter, resetFilters };
};