import { useMemo } from "react";
import { Tag } from "../../../types/image-types";

interface ImageTagsProps {
  allTags: string[] | number[];
  tags: Tag[] | number[];
}

const ImageTags = ({ allTags, tags }: ImageTagsProps) => {
  
  const visibleTags = useMemo(() => {
    if (!tags || !allTags) return [];
    return tags.map(tagId => {
        const foundTag = allTags.find(t => t.id === tagId);
        return foundTag ? foundTag.name : String(tagId);
    });
  }, [tags, allTags]);

  return (
    <>
      {/* { allTags?.length && */}
        <div className="image-tags w-100">
          {/* {tags.map((id) => {
            const tag = allTags.find((obj) => obj.id === id);
            if (!tag) {
              console.log('failed to find ' + id)
            }
            return (
              <>
                { tag &&
                  <button type="button" className="me-2 mt-2 btn btn-primary">
                    { tag.name }
                  </button>
                }
              </>
            )
          })} */}
        </div>
      {/* } */}
    </>
  )
}

export default ImageTags
