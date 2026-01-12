export interface Image {
    id: number;
    file: {
      name: string;
      type: string;
      sizeMB: number;
    };
    dimensions: {
      width: number;
      height: number;
    };
    tags: Tag[] | number[];
};

export interface Tag {
    id: number;
    name: string;
}