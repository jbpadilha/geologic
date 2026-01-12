import { Image } from "../../../types/image-types";

const imagesData = '../../../../data/images.json';
const tagsData = '../../../../data/tags.json';

export const imagesService = {
    getImages: async (): Promise<Image[]> => {
        return new Promise((resolve, reject) => {
            // Setting some time just to simulate the API
            setTimeout(() => {

            }, 500);
        });
    }
};