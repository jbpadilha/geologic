import { useEffect, useState } from "react";
import { Image, Tag } from "../../../types/image-types";
import { imagesService } from "../api/imagesService";

export const useImagesData = () => {

    const [images, setImages] = useState<Image[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const data = await imagesService.getImages();
                setImages(data);
            } catch(err) {
                setErrorMessage(err instanceof Error ? err.message : 'Failed to load tags');
            }
            finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);
    return { images, loading, errorMessage };
};