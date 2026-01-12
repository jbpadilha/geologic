import { APPLICATION_JSON, CONTENT_TYPE, GET } from './../../../utils/constants';
import { Image, Tag } from "../../../types/image-types";
import { safeConversion } from "../../../utils/safeConversion";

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
            let imagesJsonObj = await safeConversion<Image[]>(imagesResult, []);
            const tagsJsonObj = await safeConversion<Tag[]>(tagsResult, []);
            
            if (imagesJsonObj.length === 0) {
                throw new Error('No images found');
            }

            // If Image has Tags, add Tag Interface instead of Array of number
            // If there is no Tags, no necessary this
            if (tagsJsonObj.length > 0) {
                imagesJsonObj = imagesJsonObj.map(img => {
                    if (img.tags.length === 0) return img;

                    // changing Tag Id to Tag Object
                    const arrayTags: number[] = img.tags as number[];
                    const tagObj: Tag[] = arrayTags.map(id => tagsJsonObj.find(t => t.id === id)).filter((tag): tag is Tag => tag !== undefined);

                    return Object.assign({}, imagesJsonObj, { tagObj });
                });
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