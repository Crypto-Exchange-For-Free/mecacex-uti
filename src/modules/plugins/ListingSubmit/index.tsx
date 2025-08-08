import React from 'react';
import { Child, listingMock } from './constants';
import { useTranslate } from 'hooks/useTranslate';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';

export const ListingSubmitMobile: React.FC = React.memo(() => {
  const translate = useTranslate();

  return (
    <div className='listing-submit-mobile'>
      <h3 className='listing-submit-mobile__header'>{translate('page.submitlisting.title')}</h3>
      <div className='listing-submit-mobile__container'>
        <div className='listing-submit-mobile__notification '>
          {translate('page.submitlisting.notification')}
        </div>
        <div className='listing-submit-mobile__body'>
          <div className='listing-submit-mobile__body__header'>
            <h4>{translate('page.submitlisting.header')}</h4>
            <p className='listing-submit-mobile__hightline listing-submit-mobile__body__header__lablel'>
              {translate('page.submitlisting.integrationFee')}
            </p>
            <p className='listing-submit-mobile__body__header__price'>
              {translate('page.submitlisting.price')}
            </p>
          </div>
          <div className='listing-submit-mobile__content'>
            <div className='listing-submit-mobile__content__header'>
              <div className='listing-submit-mobile__content__title'>
                {translate('page.submitlisting.liquidityRequirement')}
              </div>
              <div className='listing-submit-mobile__content__description'>
                {translate('page.submitlisting.liquidityDescription')}
              </div>
            </div>
            <div className='listing-submit-mobile__content__body'>
              {listingMock.children.map((child: Child, index) => (
                <div key={index}>
                  {child.type === 'list' ? (
                    <>
                      <div className='listing-submit-mobile__content__sub__title'>
                        {translate(child.title)}
                      </div>
                      <ul className='listing-submit-mobile__content__sub__description'>
                        {child?.list?.map((desc, i) => (
                          <li key={i}>{translate(desc)}</li>
                        ))}
                      </ul>
                    </>
                  ) : child.type === 'default' ? (
                    <>
                      <div className='listing-submit-mobile__content__sub__title'>
                        {translate(child.title)}
                      </div>
                      <p className='listing-submit-mobile__content__sub__description'>
                        {translate(child?.description || '')}
                      </p>
                    </>
                  ) : (
                    <a href={child?.ref} className='listing-submit-mobile__content__sub__link'>
                      {translate(child.title)}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className='listing-submit-mobile__footer'>
          <h4 className='listing-submit-mobile__footer__title'>
            {translate('page.submitlisting.footerTitle')}
          </h4>
          <div className='listing-submit-mobile__card'>
            <div className='listing-submit-mobile__card__content'>
              <img src={AvatarSVG} alt='' className='listing-submit-mobile__card__content__avatar' />
              <div className='listing-submit-mobile__card-content__details'>
                <div className='listing-submit-mobile__card__content__name'>
                  {translate('page.submitlisting.managerName')}
                </div>
                <div className='listing-submit-mobile__card__content__role'>
                  {translate('page.submitlisting.managerRole')}
                </div>
              </div>
            </div>
            <div className='listing-submit-mobile__buttons'>
              <button className='listing-submit-mobile__button'>
                <img src={TelegramSVG} alt='' />
                {translate('page.submitlisting.telegram')}
              </button>
            </div>
          </div>
          <div className='listing-submit-mobile__info'>
            <div className='listing-submit-mobile__content__description'>
              {translate('page.submitlisting.info1')}
            </div>
            <div className='listing-submit-mobile__content__description'>
              {translate('page.submitlisting.info2')}
            </div>
            <div className='listing-submit-mobile__content__description'>
              {translate('page.submitlisting.info3')}
            </div>
            <div className='listing-submit-mobile__content__description'>
              <strong>{translate('page.submitlisting.delistingPolicy')}</strong>{' '}
              {translate('page.submitlisting.delistingDescription')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
