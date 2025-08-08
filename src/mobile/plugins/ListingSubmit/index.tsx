import React, { useCallback } from 'react';
import { Child, listingMock } from './constants';
import { useTranslate } from 'hooks/useTranslate';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import ListingSubmitMobileZH from './components/ListingSubmitZH';
import ListingSubmitMobileKO from './components/ListingSubmitKO';
import ListingSubmitMobileEN from './components/ListingSubmitEN';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import { useSelector } from 'react-redux';

export const ListingSubmitMobile: React.FC = React.memo(() => {
  const translate = useTranslate();

  const language = useSelector(selectCurrentLanguage);

  const renderListingBody = useCallback(()=>{
      switch(language){
          case 'zh':
              return <ListingSubmitMobileZH/>
          case 'ko':
              return <ListingSubmitMobileKO/>
          default:
              return <ListingSubmitMobileEN/>
      }
  },[])

  return (
    <div className='listing-submit-mobile'>
      <h3 className='listing-submit-mobile__header'>{translate('page.submitlisting.title')}</h3>
      <div className='listing-submit-mobile__container'>
        <div className='listing-submit-mobile__notification '>
          {translate('page.submitlisting.notification')}
        </div>
        {renderListingBody()}
      </div>
    </div>
  );
});
