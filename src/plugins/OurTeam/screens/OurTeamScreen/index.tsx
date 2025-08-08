import React from 'react';
import { useTranslate } from 'hooks/useTranslate';
import avatar1 from 'assets/images/ourTeam/profilePicture/avatar1.webp';
import avatar2 from 'assets/images/ourTeam/profilePicture/avatar2.webp';
import avatar3 from 'assets/images/ourTeam/profilePicture/avatar3.webp';
import avatar4 from 'assets/images/ourTeam/profilePicture/avatar4.webp';
import avatar5 from 'assets/images/ourTeam/profilePicture/avatar5.webp';
import avatar6 from 'assets/images/ourTeam/profilePicture/avatar6.webp';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import { DiscordIcon } from 'assets/icons/DiscordIcon';
export function OurTeamScreen() {
    const translate = useTranslate();

    React.useEffect(() => {
        globalThis.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, []);

    const ourTeamList = [
        {
            avatar: avatar1,
            name: 'Ethan Hao (易昊)',
            position: translate('page.body.ourTeam.position.founder'),
            socials: [
                {
                    socialIcon: (
                        <img className='our-team-screen__list__item__social__icon' src={TelegramSVG} alt='' />
                    ),
                    socialId: 'ethan_MecaCEX',
                    socialUrl: 'https://t.me/ethan_MecaCEX',
                },
                /* {
                    socialIcon: (
                        <FaDiscord className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'N/A',
                    socialUrl: '#',
                }, */
            ],
           
        },
        {
            avatar: avatar2,
            name: 'Jung Han-sol (정한솔)',
            position: translate('page.body.ourTeam.position.co-Founder'),
            socials: [
                /* {
                    socialIcon: (
                        <FaTelegramPlane className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'Oleksandr',
                    socialUrl: '#',
                },
                {
                    socialIcon: (
                        <FaDiscord className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'Oleksandr',
                    socialUrl: '#',
                }, */
            ],
        },
        {
            avatar: avatar3,
            name: 'Yoon Jae-min (윤재민)',
            position: translate('page.body.ourTeam.position.blockchain-Leader'),
             socials: [
                /* {
                    socialIcon: (
                        <FaTelegramPlane className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'Oleksandr',
                    socialUrl: '#',
                },
                {
                    socialIcon: (
                        <FaDiscord className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'Oleksandr',
                    socialUrl: '#',
                }, */
            ],
        },
        {
            avatar: avatar4,
            name: 'Soo Jin  Choi (수진)',
            position: translate('page.body.ourTeam.position.social'),
             socials: [
                {
                    socialIcon: (
                        <img className='our-team-screen__list__item__social__icon' src={TelegramSVG} alt='' />
                    ),
                    socialId: 'SooJin_MecaCEX',
                    socialUrl: 'https://t.me/@SooJin_MecaCEX',
                },
                {
                    socialIcon: (
                        <DiscordIcon className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'soojin_mecacex',
                    socialUrl: 'https://discordapp.com/users/1296280890653278370',
                },
            ],
        },
        {
            avatar: avatar5,
            name: 'Lee Tae Jong (태종)',
            position: translate('page.body.ourTeam.position.listing-leader'),
             socials: [
                {
                    socialIcon: (
                        <img className='our-team-screen__list__item__social__icon' src={TelegramSVG} alt='' />
                    ),
                    socialId: 'LeeJong_MecaCEX',
                    socialUrl: 'https://t.me/LeeJong_MecaCEX',
                },
                {
                    socialIcon: (
                        <DiscordIcon className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'lee_tae_mecacex',
                    socialUrl: 'https://discordapp.com/users/1295558988141822006',
                },
            ],
        },
        {
            avatar: avatar6,
            name: 'Mathieu Lambert',
            position: translate('page.body.ourTeam.position.support-leader'),
             socials: [
                /* {
                    socialIcon: (
                        <FaTelegramPlane className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'Oleksandr',
                    socialUrl: '#',
                },
                {
                    socialIcon: (
                        <FaDiscord className='our-team-screen__list__item__social__icon' />
                    ),
                    socialId: 'Oleksandr',
                    socialUrl: '#',
                }, */
            ],
        },
    ];

    return (
        <div className='our-team-screen'>
            <div className='our-team-screen__title'>
                <div className='our-team-screen__title__content'>
                    {translate('page.body.ourTeam.title')}
                </div>
                <div className='our-team-screen__title__subtitle'>
                    {translate('page.body.ourTeam.subtitle')}
                </div>
            </div>
            <div className='our-team-screen__description'>
                {translate('page.body.ourTeam.description1')}
                <a className='our-team-screen__description__url' href='#' target='blank'>
                    service@mecacex.com
                </a>
                {translate('page.body.ourTeam.description2')}
            </div>
            <div className='our-team-screen__list'>
                {ourTeamList.map(item => (
                    <div className='our-team-screen__list__item'>
                        <img
                            src={item.avatar}
                            alt=''
                            className='our-team-screen__list__item__avatar'
                        />
                        <div className='our-team-screen__list__item__name'>{item.name}</div>
                        <div className='our-team-screen__list__item__position'>{item.position}</div>
                        <div className='our-team-screen__list__item__social--wrapper'>
                            {item.socials.map(item => <a
                                className='our-team-screen__list__item__social'
                                href={item.socialUrl}
                                target='blank'
                            >
                                {item.socialIcon}
                                <div className='our-team-screen__list__item__social__id'>
                                    @{item.socialId}
                                </div>
                            </a> )}
                        </div>
                        
                       
                    </div>
                ))}
            </div>
        </div>
    );
}
