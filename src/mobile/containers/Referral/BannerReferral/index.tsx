import React, { useMemo } from 'react';
import { useTranslate } from 'hooks/useTranslate';
import Guide1SVG from 'assets/images/referral/guide1.svg';
import Guide2SVG from 'assets/images/referral/guide2.svg';
import Guide3SVG from 'assets/images/referral/guide3.svg';
import GuideArrowSVG from 'assets/images/referral/guideArrow.svg';

export const ReferralMobileBanner = React.memo(() => {
    const translate = useTranslate();

    const bannerGuideInfo = useMemo(
        () => [
            {
                image: Guide1SVG,
                title: translate('page.mobile.referral.banner.guide.title.1'),
                description: translate('page.mobile.referral.banner.guide.description.1'),
            },
            {
                image: Guide2SVG,
                title: translate('page.mobile.referral.banner.guide.title.2'),
                description: translate('page.mobile.referral.banner.guide.description.2'),
            },
            {
                image: Guide3SVG,
                title: translate('page.mobile.referral.banner.guide.title.3'),
                description: translate('page.mobile.referral.banner.guide.description.3'),
                percentage: '90%',
            },
        ],
        [],
    );

    return (
        <div className="referral-mobile__banner">
            <div className="referral-mobile__banner__title">
                {translate('page.profile.referral.banner.title')} <span className="referral-mobile--hightline">1,000 USDT</span>
            </div>
            <div className="referral-mobile__banner__guide">
                {bannerGuideInfo.map((guide, index) => (
                    <React.Fragment key={index}>
                        <div className="referral-mobile__banner__guide__item">
                            <img src={guide.image} alt="image" className="referral-mobile__banner__guide__item__image" />
                            <div className="referral-mobile__banner__guide__item__title" dangerouslySetInnerHTML={{ __html: guide.title }} />
                            <div className="referral-mobile__banner__guide__item__description">
                                {guide.description}
                                {guide.percentage && <p className="referral-mobile--hightline">{guide.percentage}</p>}
                            </div>
                        </div>
                        {index < 2 && (
                            <img src={GuideArrowSVG} alt="image" className="referral-mobile__banner__guide__item__arrow" />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
});
