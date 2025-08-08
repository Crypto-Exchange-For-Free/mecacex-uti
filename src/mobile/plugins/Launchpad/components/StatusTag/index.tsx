import React, { useMemo } from 'react';
import { useTranslate } from 'hooks/useTranslate';
import { KeyLanguage } from 'translations';
import { IStatus } from 'modules/plugins/launchpad';
import { presaleImageFactory } from 'assets/images/presale';

const Closed = presaleImageFactory['EndIcon'];
const Commission = presaleImageFactory['Commission'];
const Active = presaleImageFactory['ActiveIcon'];

interface StatusTagProps {
    status: IStatus;
}

export interface IColumnStatus {
    imgSrc: string;
    altText: string;
    translationKey: KeyLanguage;
    className: string;
}

const StatusMobileTag: React.FC<StatusTagProps> = ({ status }): JSX.Element => {
    const translate = useTranslate();
    
    const statusTagMap: { [key: string]: IColumnStatus } = useMemo(() => ({
        upcoming: {
            imgSrc: Commission,
            altText: 'upcoming Icon',
            translationKey: 'page.launchpad.status.commission',
            className: 'launchpad-card__tag--commission',
        },
        active: {
            imgSrc: Active,
            altText: 'active Icon',
            translationKey: 'page.launchpad.status.active',
            className: 'launchpad-card__tag--active',
        },
        completed: {
            imgSrc: Closed,
            altText: 'completed Icon',
            translationKey: 'page.launchpad.status.closed',
            className: 'launchpad-card__tag--closed',
        },
    }), []);

    const { imgSrc, altText, translationKey, className }: IColumnStatus = useMemo(() => statusTagMap[status], [status, statusTagMap]);

    return (
        <div className={`launchpad-card__tag ${className}`}>
            <img src={imgSrc} alt={altText} />
            {translationKey && translate(translationKey)}
        </div>
    );
};

export default React.memo(StatusMobileTag);
