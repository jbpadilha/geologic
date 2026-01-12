import { Image, Tag } from "../../../types/image-types";
import imagesJson from '../../../data/images.json';
import tagsJson from '../../../data/tags.json';

export const imagesService = {
    getImages: async (): Promise<Image[]> => {
        return new Promise((resolve, reject) => {
            // Setting some time just to simulate the API
            setTimeout(() => {
                const cleanImages: Image[] = imagesJson.map(img => {
                    return {
                        id: img.id,
                        file: {
                            name: img.file.name,
                            type: img.file.type,
                            size: img.file["size (MB)"],
                        },
                        dimensions: {
                            height: img.dimensions.height,
                            width: img.dimensions.width,
                        },
                        tags: tagsJson,
                    }
                })
                resolve(cleanImages);

            }, 500);
        });
    }
};