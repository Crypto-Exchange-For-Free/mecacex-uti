import React, { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import ListingSubmitEN from './components/ListingSubmitEN';
import ListingSubmitKO from './components/ListingSubmitKO';
import ListingSubmitZH from './components/ListingSubmitZH';

const ListingSubmit: React.FC = () => {
    const translate = useTranslate();
    const language = useSelector(selectCurrentLanguage);

    const renderListingBody = useCallback(()=>{
        switch(language){
            case 'zh':
                return <ListingSubmitZH/>
            case 'ko':
                return <ListingSubmitKO/>
            default:
                return <ListingSubmitEN/>
        }
    },[])
    return (
        <div className='listing-submit'>
            <h3 className='listing-submit__header'>{translate('page.submitlisting.title')}</h3>
            <div className='listing-submit__container'>
                <div className='listing-submit__notification '>
                    {translate('page.submitlisting.notification')}
                </div>
                {renderListingBody()}
            </div>
        </div>
    );
};

export default React.memo(ListingSubmit);
