import { useMemo } from "react";
import { Tag } from "../../../types/image-types";

interface ImageTagsProps {
  tags: Tag[] | number[];
}

const ImageTags = ({ tags }: ImageTagsProps) => {
  
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <>
      <div className="image-tags w-100">
        {tags.map((tag, index) => {
          const label = typeof tag === 'number' ? tag : tag.name;
          const key = typeof tag === 'number' ? `${tag}-${index}` : tag.id;
          return (
            <>
              { tag &&
                <button type="button" className="me-2 mt-2 btn btn-primary">
                  { label }
                </button>
              }
            </>
          )
        })}
      </div>
    </>
  )
}

export default ImageTags
