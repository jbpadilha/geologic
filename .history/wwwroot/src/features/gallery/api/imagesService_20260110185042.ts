import { APPLICATION_JSON, CONTENT_TYPE, GET } from './../../../utils/constants';
import { Image, Tag } from "../../../types/image-types";
import { safeConvertion } from "../../../utils/safeConversion";

export const imagesService = {
    
    getImages: async (): Promise<Image[]> => {
        try {
            const [imagesResult, tagsResult] = await Promise.all(
                [
                    fetch('../../../data/images.json', { 
                        method: GET,
                        headers: {
                            CONTENT_TYPE: APPLICATION_JSON,
                        },
                    }),
                    fetch('../../../data/tags.json'), {
                        method: GET,
                        headers: {
                            CONTENT_TYPE: APPLICATION_JSON,
                        },
                    }
                ]
            );
            if (!imagesResult.ok || !tagsResult.ok) {
                throw new Error('Failed to load images.');
            }

            // Converting Json Fetched
            const imagesJsonObj = await safeConvertion<Image[]>(imagesResult, []);
            const tagsJsonObj = await safeConvertion<Tag[]>(tagsResult, []);
            
            if (imagesJsonObj.length === 0) {
                throw new Error('No images found');
            }

            if (tagsJsonObj.length > 0) {
                
            }


        }
        catch(error) {
            throw error;
        }
    
        // return new Promise((resolve, reject) => {
        //     // Setting some time just to simulate the API
        //     setTimeout(() => {
        //         const cleanImages: Image[] = imagesJson.map(img => {
        //             return {
        //                 id: img.id,
        //                 file: {
        //                     name: img.file.name,
        //                     type: img.file.type,
        //                     size: img.file["size (MB)"],
        //                 },
        //                 dimensions: {
        //                     height: img.dimensions.height,
        //                     width: img.dimensions.width,
        //                 },
        //                 tags: tagsJson,
        //             }
        //         })
        //         resolve(cleanImages);
        //     }, 500);
        // });
    }
};