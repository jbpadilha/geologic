export interface Image {
    id: number;
    file: {
      name: string;
      type: string;
      size: number;
    };
    dimensions: {
      width: number;
      height: number;
    };
    tags: [];
};

export interface TAG {
    id: number;
    name: string;
}