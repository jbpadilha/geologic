import React from "react";
import { Image, Tag } from "../../../types/image-types";
import ImageTags from "./ImageTags";

interface ImageCardProps {
  image: Image;
}


const ImageCard = ({ image }: ImageCardProps) => {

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
                tags={image.tags as Tag[]}
            />
        </div>
    );
};

export default ImageCard;