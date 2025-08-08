import React from 'react';
import Warning from 'components/NewModal/assets/Warning.svg';

interface LauchpadErrorProps {
    messenge: any;
}

const LauchpadError: React.FC<LauchpadErrorProps> = ({ messenge, ...rest }) => {
    return (
        <div {...rest} className='launchpad-detail-register-mobile__error'>
            <img src={Warning} alt='Mecacex error' />
            <p className='launchpad-detail-register-mobile__error__message'>{messenge}</p>
        </div>
    );
};

export default React.memo(LauchpadError);
