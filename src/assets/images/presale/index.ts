const S3_DO_BASE_URL = 'https://s3.mecacex.online';

const getImageUrl = (path: string) => {
    return `${S3_DO_BASE_URL}/assets/presale/desktop/${path}`;
};

export const presaleImageFactory = {
    ActiveIcon: getImageUrl('ActiveIcon.svg'),
    AddBalance: getImageUrl('AddBalance.svg'),
    BannerDetail: getImageUrl('BannerDetail.svg'),
    BgTradeFrom: getImageUrl('BgTradeFrom-1.svg'),
    CheckIcon: getImageUrl('CheckIcon.svg'),
    Commission: getImageUrl('CommissionIcon.svg'),
    Lbanner1: getImageUrl('lbanner-1.svg'),
    Lbanner4: getImageUrl('lbanner-4.svg'),
    Lbanner2: getImageUrl('lbanner-2.svg'),
    Lbanner3: getImageUrl('lbanner-3.svg'),
    Lbanner5: getImageUrl('lbanner-5.svg'),
    LbPriceIcon: getImageUrl('lbPriceIcon.svg'),
    LbUserIcon: getImageUrl('lbUser-icon.svg'),
    MockBanner: getImageUrl('MockBanner.svg'),
    NextIcon: getImageUrl('NextIcon.svg'),
    Tab2: getImageUrl('Tab2.svg'),
    UncheckIcon: getImageUrl('UncheckIcon.svg'),
    EndIcon: getImageUrl('EndIcon.svg'),
};

export type PresaleImageFactoryType = typeof presaleImageFactory;
