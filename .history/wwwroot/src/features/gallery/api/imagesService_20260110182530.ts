import { APPLICATION_JSON, CONTENT_TYPE, GET } from './../../../utils/constants';
import { Image, Tag } from "../../../types/image-types";
import { safeFetch } from "../../../utils/safeFetch";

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

            const imagesJsonObj = await safeFetch<Image[]>(imagesResult, []);
            const tagsJsonObj = await safeFetch<Tag[]>(tagsResult, []);
            
            if (imagesJsonObj.length === 0) {
                throw new Error('No images found');
            }

            const cleanImages: Image[] = imagesJsonObj.map(img => (
                {
                    id: img.id.toString(),
                    file: {
                        name: img.file.name,
                        type: img.file.type,
                        size: img.file.size,
                    },
                    dimensions: {
                        height: img.dimensions.height,
                        width: img.dimensions.width,
                    },
                    tags: tagsJsonObj,
            }));
            return cleanImages;
        }
        catch(error) {
            throw error;
        }
      
      
                .then((response) => response.json())
      .then((data) => {
        if (data?.length) {
          
        } else {
          setErrorMessage('No images found')
        }
      })
      .catch((err) => {
        setErrorMessage('Failed to load images')
      })

    fetch('/data/tags.json', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data?.length) {
          setTags(data)
        } else {
          setErrorMessage('No tags found')
        }
      })
      .catch((err) => {
        setErrorMessage('Failed to load tags')
      })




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