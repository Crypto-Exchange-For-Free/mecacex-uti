import { useDocumentTitle, useOurTeamProfileFetch } from 'hooks';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getIcon } from '../../components/GetIcon';
import { useSelector } from 'react-redux';
import { selectOurTeamProfile } from 'modules';
import { ContactItem } from '../../components/ContactItem';
import { LinkCustom } from 'components';

export function OurTeamProfileMobileScreen() {
    const { id } = useParams<{id:string}>();
    useOurTeamProfileFetch({ id });
    const { ourTeamProfile } = useSelector(selectOurTeamProfile);
    
    const { memberInfo, memberSocials} = ourTeamProfile;

    useEffect(() => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    }, []);
    useDocumentTitle("About Us");
    
    return (
        <div className="our-team-profile-mobile content-center">
            <LinkCustom to={`/meca-team`}>
                <div className='our-team-profile-mobile__back-button'>{'←'}</div>
            </LinkCustom>

            <div className="our-team-profile-mobile__profile">
                <img 
                    className='our-team-profile-mobile__profile__avatar'
                    src={memberInfo.avatar}
                    draggable={false}
                />
                <div className="our-team-profile-mobile__profile__information">
                    <div className="our-team-profile-mobile__profile__information__name">
                        {memberInfo.firstName + ' ' + memberInfo.lastName}
                        {/* Jacob James */}
                    </div>
                    <div className="our-team-profile-mobile__profile__information__position">
                        {memberInfo.role}
                        {/* Tester */}
                    </div>
                    <div className="our-team-profile-mobile__profile__information__description">
                        {memberInfo.sharing}
                        {/* Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world Hello world */}
                    </div>
                    <div className='our-team-profile-mobile__divider'></div>
                    <div className="our-team-profile-mobile__profile__information__contact">
                        {memberInfo.contacts.map((contact, index) => (
                            <ContactItem contact={contact} key={index} />
                        ))}
                        {/* {
                            [
                                { label: 'Website', content: '1234567890'},
                                { label: 'Website', content: '1234567890'},
                                { label: 'Website', content: '1234567890'},
                            ].map((contact, index) => (
                                <div key={index} className='our-team-profile-mobile__profile__information__contact__wrapper'>
                                    <ContactItem contact={contact}  />
                                </div>
                            ))
                        } */}
                    </div>
                    <div className="our-team-profile-mobile__profile__information__icons">
                        {memberSocials.map((memberSocial) => (
                            <a href={memberSocial.link} key={memberSocial.id} className='our-team-profile-mobile__profile__information__icon' >
                                {getIcon(memberSocial.name)}
                            </a>
                        ))}

                        {/* {[
                            { id: '1', link: 'https://google.com', name: 'Facebook'},
                            { id: '2', link: 'https://google.com', name: 'Telegram'},
                            { id: '3', link: 'https://google.com', name: 'Instagram'}
                        ].map((memberSocial) => (
                            <a href={memberSocial.link} key={memberSocial.id} className='our-team-profile-mobile__profile__information__icon' >
                                {getIcon(memberSocial.name)}
                            </a>
                        ))} */}
                    </div>
                </div>
            </div>

            <div className='our-team-profile-mobile__divider'></div>
            <div 
                className="our-team-profile-mobile__description"
                dangerouslySetInnerHTML={{
                    __html: memberInfo.description
                }}
            > 
            {/* 123123 */}
            </div>
        </div>
    );
}