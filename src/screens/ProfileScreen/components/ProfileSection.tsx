import React from 'react';
import OKIcon from '../assets/OKIcon.svg';
import warningIcon from '../assets/warningIcon.svg';

type AdditionActiveType = "OK" | "WARNING";

interface ProfileRow {
    iconUrl: string,
    title: string,
    description?: string,
    addition?: string,
    additionActive?: AdditionActiveType | string | undefined,
    buttonText?: string,
    buttonActive?: boolean,
    buttonFunction?: any,
}

export function ProfileSection(profileRows: ProfileRow[], title?: string) {
    return (
        <>
            <div className="td-pg-profile__content__account-security__divider"></div>
            <div className="td-pg-profile__content__account-security__section">
                {title && <div className="td-pg-profile__content__account-security__section__title">{title}</div>}
                {profileRows.map((item) => (
                    <div
                        key={item.title}
                        className="td-pg-profile__content__account-security__section__row"
                    >
                        <img src={item.iconUrl} alt="image" className="td-pg-profile__content__account-security__section__row__icon" />
                        <div className="td-pg-profile__content__account-security__section__row__info">
                            <div className="td-pg-profile__content__account-security__section__row__info__title">{item.title}</div>
                            {item.description && <div className="td-pg-profile__content__account-security__section__row__info__description">{item.description}</div>}
                        </div>
                        {
                            item.addition &&
                            <div
                                className={`td-pg-profile__content__account-security__section__row__addition${item.additionActive === "OK" ? "--ok" : ""}${item.additionActive === "WARNING" ? "--warning" : ""}`}
                            >
                                {item.additionActive === "OK" && (
                                    <img
                                        className='td-pg-profile__content__account-security__section__row__addition__icon'
                                        src={OKIcon}
                                        alt='image'
                                    />
                                )}
                                {item.additionActive === "WARNING" && (
                                    <img
                                        className='td-pg-profile__content__account-security__section__row__addition__icon'
                                        src={warningIcon}
                                        alt='image'
                                    />
                                )}
                                {item.addition}
                            </div>}
                        {item.buttonText &&
                            <div
                                className={`td-pg-profile__content__account-security__section__row__button${item.buttonActive ? "--active" : ""}`}
                                onClick={item.buttonFunction}
                            >{item.buttonText}</div>}
                    </div>
                ))}
            </div>
        </>
    );
}