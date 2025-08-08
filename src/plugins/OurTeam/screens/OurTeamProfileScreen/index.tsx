import { useDocumentTitle, useOurTeamProfileFetch } from 'hooks';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getIcon } from './components/GetIcon';
import { useSelector } from 'react-redux';
import { selectOurTeamProfile } from 'modules';
import { ContactItem } from './components/ContactItem';
import { LinkCustom } from 'components';

export function OurTeamProfileScreen() {
    const { id } = useParams<{id:string}>();
    useOurTeamProfileFetch({ id });
    const { ourTeamProfile } = useSelector(selectOurTeamProfile);
    
    const { memberInfo, memberSocials} = ourTeamProfile;

    useEffect(() => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    }, []);
    useDocumentTitle("Our Team");
    
    return (
        <div className="our-team-profile content-center">
            <LinkCustom to={`/meca-team`}>
                <div className='our-team-profile__back-button'>{'←'}</div>
            </LinkCustom>

            <div className="our-team-profile__profile">
                <img 
                    className='our-team-profile__profile__avatar'
                    src={memberInfo.avatar}
                    draggable={false}
                />
                <div className="our-team-profile__profile__information">
                    <div className="our-team-profile__profile__information__name">
                        {memberInfo.firstName + ' ' + memberInfo.lastName}
                        </div>
                    <div className="our-team-profile__profile__information__position">
                        {memberInfo.role}
                    </div>
                    <div className="our-team-profile__profile__information__description">
                        {memberInfo.sharing}
                        </div>
                    <div className='our-team-profile__profile__information__divider'></div>
                    <div className="our-team-profile__profile__information__contact">
                        {memberInfo.contacts.map((contact, index) => (
                            <ContactItem contact={contact} key={index}/>
                        ))}
                    </div>
                    <div className="our-team-profile__profile__information__icons">
                        {memberSocials.map((memberSocial) => (
                            <a href={memberSocial.link} key={memberSocial.id}>
                                {getIcon(memberSocial.name)}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div 
                className="our-team-profile__description"
                dangerouslySetInnerHTML={{
                    __html: memberInfo.description
                }}
            >
            </div>
        </div>
    );
}