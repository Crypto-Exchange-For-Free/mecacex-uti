import React from 'react';

export interface paymentTokenCardProps {
    paymentToken: string;
    paymentIcon: string;
    active?: boolean;
    onClick: () => void;
}

const PaymentTokenCard: React.FC<paymentTokenCardProps> = ({
    paymentToken,
    paymentIcon,
    active,
    onClick,
    ...rest
}) => {
    return (
        <div className={`payment-token-card ${active ? 'payment-token-card--active' : ''}`} onClick={()=>onClick()} {...rest}>
            <img src={paymentIcon} alt={paymentToken} className='payment-token-card__icon' />
            <span className='payment-token-card__text'>{paymentToken}</span>
        </div>
    );
};

export default React.memo(PaymentTokenCard);
