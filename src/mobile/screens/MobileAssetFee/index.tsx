import React from 'react';
import backGroundImage from 'assets/images/mobileAssetFeeBanner.svg';
import arrowRight from 'mobile/assets/icons/arrowRight.svg';
import { Image } from 'antd';
import { useHistory } from 'react-router';
import { useTranslate } from 'hooks/useTranslate';

const ScreenBackground = {
	backgroundImage: `url(${backGroundImage})`,
	backgroundSize: 'cover',
	backgroundPosition: 'center',
	backgroundRepeat: 'no-repeat',
};
const MobileAssetFee = () => {
	const history = useHistory();
	const translate = useTranslate();

	const handleToTrade = () => {
		history.push('trade/btcusdt');
	};
	return (
		<div className="mobile-asset-fee">
			<div className="mobile-asset-fee__banner" style={ScreenBackground}>
			</div>
			<div className="mobile-asset-fee_container">
				<div className="mobile-asset-fee_item">
					<div className="mobile-asset-fee_item__heading">
						<p>{translate('mobile.page.assetFee.tradeFee.spot')}</p>
						<div onClick={() => handleToTrade()}>
							<p>{translate('mobile.page.assetFee.trading.spot')}</p>
							<Image width={6} src={arrowRight} preview={false} alt="arrow" />
						</div>
					</div>
					<div className="mobile-asset-fee_item__content">
						<div>
							<p>{translate('mobile.page.assetFee.current')}</p>
						</div>
						<div>
							<p>Maker/Taker</p>
							<p>0.5% / 0.5%</p>
						</div>
					</div>
				</div>
				<div className="mobile-asset-fee_item">
					<div className="mobile-asset-fee_item__heading">
						<p>{translate('mobile.page.assetFee.tradeFee.futures')}</p>
						<div>
							<p style={{ color: '#b9a9a9' }}>{translate('mobile.page.assetFee.trading.futures')}</p>
							<Image width={6} src={arrowRight} preview={false} alt="arrow" />
						</div>
					</div>
					<div className="mobile-asset-fee_item__content mt-5 d-flex algin-item-centers justify-content-center h4">
						<p style={{ color: 'var(--yellow)' }}>{translate('mobile.page.assetFee.comingSoon')}</p>
					</div>
				</div>
			</div>
		</div>
	);
};
export default MobileAssetFee;
