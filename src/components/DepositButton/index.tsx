import { SpotIcon } from 'containers/WalletSideBar/assets';
import { useTranslate } from 'hooks/useTranslate';
import React from 'react';
import { Link } from 'react-router-dom';

const DepositLink:React.FC = () => {
    const translate = useTranslate();
    return (
        <Link to={'/wallets/deposit/coin/USDT'} className='DepositLink'>
            <SpotIcon />
            <span>{translate('page.wallet.sidebar.deposit')}</span>
        </Link>
    );
};

export default DepositLink;
