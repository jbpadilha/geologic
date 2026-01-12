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
    tags: Tag[];
};

export interface Tag {
    id: number;
    name: string;
}