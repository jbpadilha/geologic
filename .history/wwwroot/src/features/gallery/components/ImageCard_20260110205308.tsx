import React from "react";
import { Image } from "../../../types/image-types";
import ImageTags from "./ImageTags";

interface ImageCardProps {
  image: Image;
  allTags?: string[];
}


const ImageCard = ({ image, allTags }: ImageCardProps) => {

    return (
        <div className="image-item col-3 p-2">
            <div
            style={{
                width: '100%',
                aspectRatio: 1,
                backgroundImage: `url(assets/images/${image.file?.name})`,
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundColor: '#eee',
            }}
            className="w-100 border border-secondary"
            />
            <ImageTags
                key={`${image.id}-tags`}
                allTags={allTags || []}
                tags={image.tags}
            />
        </div>
    );
};

export default ImageCard;