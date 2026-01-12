import { useMemo } from "react";
import { Tag } from "../../../types/image-types";

interface ImageTagsProps {
  tags: Tag[];
}

const ImageTags = ({ tags }: ImageTagsProps) => {
  
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <>
      <div className="image-tags w-100">
        {tags.map((tag) => (
          <button key={tag.id} type="button" className="me-2 mt-2 btn btn-primary">
            { tag.name }
          </button>
        )
        )}
      </div>
    </>
  )
}

export default ImageTags
