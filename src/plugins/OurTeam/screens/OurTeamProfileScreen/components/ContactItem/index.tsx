import { Contact } from 'modules';
import React from 'react';

interface Props {
    contact: Contact
}

export function ContactItem({ contact }: Props) {
    const { label, content} = contact;

    switch (label) {
        case 'Website':
            return (
                <a className="our-team-profile__profile__information__contact__link" href={content}>
                    <div className="our-team-profile__profile__information__contact__item">
                        <span>{label + " :"}</span>
                        {content}
                    </div>
                </a>
            )

        default:
            return (
                <div className="our-team-profile__profile__information__contact__item">
                    <span>{label + ":"}</span>
                    {content}
                </div>
            )
    }
}