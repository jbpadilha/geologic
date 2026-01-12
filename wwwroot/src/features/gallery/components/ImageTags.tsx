import { useMemo } from "react";
import { Tag } from "../../../types/image-types";

interface ImageTagsProps {
  tags: Tag[];
  onTagClick: (tag: Tag) => void;
}

const ImageTags = ({ tags, onTagClick }: ImageTagsProps) => {
  
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <>
      <div className="image-tags w-100 d-flex flex-wrap gap-1 mt-2">
        {tags.map((tag) => (
          <button 
            key={tag.id}
            type="button"
            className="btn btn-outline-secondary btn-sm rounded-pill"
            onClick={(e) => {
              e.preventDefault();
              onTagClick(tag);
            }}
            >
            { tag.name }
          </button>
        )
        )}
      </div>
    </>
  )
}

export default ImageTags
