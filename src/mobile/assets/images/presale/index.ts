const S3_DO_BASE_URL = 'https://s3.mecacex.online';

const getImageUrl = (path: string) => {
    return `${S3_DO_BASE_URL}/assets/presale/mobile/${path}`;
};

export const presaleMobileImageFactory = {
    Lbanner1: getImageUrl('lbanner-1.svg'),
    Lbanner2: getImageUrl('lbanner-2.svg'),
    Lbanner3: getImageUrl('lbanner-3.svg'),
    Lbanner4: getImageUrl('lbanner.svg'),
};

export type PresaleImageMobileFactoryType = typeof presaleMobileImageFactory;
