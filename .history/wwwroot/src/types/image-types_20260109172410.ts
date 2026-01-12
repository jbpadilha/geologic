export interface Image {
    id: string;
    file: {
      name: string;
      type: string;
      size: number;
    };
    dimensions: {
      width: number;
      height: number;
    };
    tags: number[];
};

export interface TAG {
    id: string;
    name: string;
}