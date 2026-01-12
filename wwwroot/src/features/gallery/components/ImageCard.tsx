import { Image, Tag } from "../../../types/image-types";
import ImageTags from "./ImageTags";

interface ImageCardProps {
  image: Image;
  onTagClick: (tag: Tag) => void;
}


const ImageCard = ({ image, onTagClick }: ImageCardProps) => {

    return (
        <div className="image-item card h-100 p-2 shadow-sm">
            <img
                src={`/assets/images/${image.file?.name}`}
                alt={image.file?.name}
                loading="lazy"
                className="w-100 border rounded"
                style={{ aspectRatio: '1/1', objectFit: 'contain', backgroundColor: '#eee' }}
            />
            <div className="d-flex justify-content-between mt-2 text-muted small fw-bold">
                <span>{image.file?.sizeMB.toFixed(2)} MB</span>
                <span>{image.dimensions?.width} x {image.dimensions?.height} px</span>
            </div>
            <ImageTags
                key={`${image.id}-tags`}
                tags={image.tags as Tag[]}
                onTagClick={onTagClick}
            />
        </div>
    );
};

export default ImageCard;