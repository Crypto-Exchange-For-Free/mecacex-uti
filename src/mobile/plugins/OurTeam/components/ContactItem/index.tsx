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
                <a className="contact-item__link" href={content}>
                    <div className="contact-item">
                        <span className='contact-item__label'>{label + ":"}</span>
                        <span className='contact-item__content'>{content}</span>
                    </div>
                </a>
            )

        default:
            return (
                <div className="contact-item">
                    <span className='contact-item__label'>{label + ":"}</span>
                    <span className='contact-item__content'>{content}</span>
                </div>
            )
    }
}