import React from 'react';
import { useSelector } from 'react-redux';
import { selectLaunchpadDetailData } from 'modules/plugins/launchpad';
import { LoadingMobile } from 'mobile/components/Loading';

const FormMobileBonus: React.FC = () => {
    const launchpadDetail = useSelector(selectLaunchpadDetailData);

    if (!Boolean(launchpadDetail)) {
        return <LoadingMobile />;
    }

    return (
        <div className='launchpad-mobile-detail-register'>
            <div className='launchpad-mobile-detail-register__list'>
                {launchpadDetail?.coinBonuses?.map((bonus, index) => (
                    <div
                        key={`launchpad-mobile-detail-register__${index}`}
                        className='launchpad-mobile-detail-register__item'
                    >
                        <div className='launchpad-mobile-detail-register__item__icon'>
                            <img src={launchpadDetail?.tokenIcon} alt='Token Icon' />
                            <span>{launchpadDetail?.tokenId?.toUpperCase()}</span>
                        </div>
                        <div className='launchpad-mobile-detail-register__item__info'>
                            <span>{bonus.minAmount}</span>
                            {bonus.maxAmount && <span>-</span>}
                            <span>{bonus.maxAmount}</span>
                        </div>
                        {bonus.bonusPercentage !== null ? (
                            <div className='launchpad-mobile-detail-register__item__bonus'>
                                {bonus.bonusPercentage} %
                            </div>
                        ) : (
                            <div className='launchpad-mobile-detail-register__item__bonus'>
                                {bonus.fixedBonus} {launchpadDetail?.tokenId?.toUpperCase()}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default React.memo(FormMobileBonus);
