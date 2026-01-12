import { Image } from "../../../types/image-types";
import imagesJson from '../../../data/images.json';
import tagsJson from '../../../data/tags.json';

export const imagesService = {
    getImages: async (): Promise<Image[]> => {
        return new Promise((resolve, reject) => {
            // Setting some time just to simulate the API
            setTimeout(() => {
                
                // Tag List
                const tagMap = new Map<number, string>();
                tagsJson.forEach(tag => tagMap.set(tag.id, tag.name));

                // Normalizing Data
                const cleanImages: Image[] = imagesJson.map((img) => {
                    const tagInterfaceObj = img.tags.map(tagId => tagMap.get(tagId) || []);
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
                        tags: tagInterfaceObj,
                    }
                })
                resolve(cleanImages);

            }, 500);
        });
    }
};