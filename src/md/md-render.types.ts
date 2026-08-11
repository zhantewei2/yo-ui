export type InjectImgInfo={
    url:string;
    widthNature?: number;
    heightNature?: number;
    loading?: boolean;
    success?: boolean;
    failure?: boolean;
}

export type MdRenderInject={
    collectionImgInfo: InjectImgInfo[],

}
