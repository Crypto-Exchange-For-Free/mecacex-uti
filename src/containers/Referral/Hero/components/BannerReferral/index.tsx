import React, { useMemo } from 'react';
import { useTranslate } from 'hooks/useTranslate';
import Guide1SVG from 'assets/images/referral/guide1.svg';
import Guide2SVG from 'assets/images/referral/guide2.svg';
import Guide3SVG from 'assets/images/referral/guide3.svg';
import GuideArrowSVG from 'assets/images/referral/guideArrow.svg';

export const ReferralBanner = React.memo(() => {
	const translate = useTranslate();

	const bannerGuideInfo = useMemo(
		() => [
			{
				image: Guide1SVG,
				title: translate('page.profile.referral.banner.guide.title.1'),
				description: translate('page.profile.referral.banner.guide.description.1'),
			},
			{
				image: Guide2SVG,
				title: translate('page.profile.referral.banner.guide.title.2'),
				description: translate('page.profile.referral.banner.guide.description.2'),
			},
			{
				image: Guide3SVG,
				title: translate('page.profile.referral.banner.guide.title.3'),
				description: translate('page.profile.referral.banner.guide.description.3'),
				percentage: '90%',
			},
		],
		[],
	);

	return (
		<div className="td-pg-referral__banner">
			<div className="td-pg-referral__banner__title">
				{translate('page.profile.referral.banner.title')} <span className="td-pg-referral--hightline">1,000 USDT</span>
			</div>
			<div className="td-pg-referral__banner__guide">
				{bannerGuideInfo.map((guide, index) => {
					return (
						<>
							<div className="td-pg-referral__banner__guide__item">
								<img src={guide.image} alt="image" className="td-pg-referral__banner__guide__item__image" />
								<div className="td-pg-referral__banner__guide__item__title">{guide.title}</div>
								<div className="td-pg-referral__banner__guide__item__description">
									{guide.description}
									<span className="td-pg-referral--hightline">{guide.percentage}</span>
								</div>
							</div>
							{index < 2 && (
								<img src={GuideArrowSVG} alt="image" className="td-pg-referral__banner__guide__item__arrow" />
							)}
						</>
					);
				})}
			</div>
		</div>
	);
});
