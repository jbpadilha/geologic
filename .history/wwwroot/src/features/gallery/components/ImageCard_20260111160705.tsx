import { Image, Tag } from "../../../types/image-types";
import ImageTags from "./ImageTags";

interface ImageCardProps {
  image: Image;
  onTagClick: (tag: string) => void;
}


const ImageCard = ({ image, onTagClick }: ImageCardProps) => {

    return (
        <div className="image-item card h-100 p-2 shadow-sm">
            <div
            style={{
                width: '100%',
                aspectRatio: '1 / 1',
                backgroundImage: `url(assets/images/${image.file?.name})`,
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundColor: '#eee',
            }}
            className="w-100 border border-secondary rounded"
            role="img"
            aria-label={image.file?.name}
            />
            <ImageTags
                key={`${image.id}-tags`}
                tags={image.tags as Tag[]}
                onTagClick={onTagClick}
            />
        </div>
    );
};

export default ImageCard;