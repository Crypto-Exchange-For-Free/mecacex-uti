import { User } from "@sentry/browser";
import React, { useState } from "react";
import { UserActivityDataInterface, alertPush } from "modules";
import { copy, getUserAgentBrowserAndDevice, localeDate } from "helpers";
import { ProfileSection } from "./ProfileSection";
import { useDispatch } from "react-redux";
import copyIcon from '../assets/copy.svg';
import emailIcon from '../assets/email.svg';
import lockIcon from '../assets/lock.svg';
import googleIcon from '../assets/google.svg';
import { useTranslate } from "hooks/useTranslate";
import EyeShowIcon from "assets/icons/EyeShowIcon";
import formatHideEmail from "helpers/formatHideEmail";
import EyeHideIcon from "assets/icons/EyeHideIcon";

export function ProfileAccountSecurity({user, buttonFunctions,lastLogin }:  {user: User, buttonFunctions: any, lastLogin?: UserActivityDataInterface }) {
    const dispatch = useDispatch();
    const translate = useTranslate();
    const [isHideEmail, setIsHideEmail] = useState(true);
    const browser = getUserAgentBrowserAndDevice(lastLogin?.user_agent as string);
	const ip = lastLogin ? lastLogin.user_ip : '';
	const time = lastLogin ? localeDate(lastLogin.created_at, 'fullDate') : '';
    const activitySummarize = [
		{
			title: "UID",
			content: user.uid,
			copy: true,
		},
		{
			title: translate("page.profile.accountSecurity.lastLoginTime"),
			content:  (browser.browserName && time ) ? browser.browserName + " | " + time.substring(0, 10) : "",
		},
		{
			title: translate("page.profile.accountSecurity.level"),
			content: (user.level > 2) ? translate("page.profile.accountSecurity.level.high") : translate("page.profile.accountSecurity.level.low"),
		},
		{
			title: translate("page.profile.accountSecurity.lastLogin"),
			content: time ?  time.substring(0, 10) + "," + time.substring(10) + " (" + ip + ")" : "",
		},
	]

    const basic = [
        {
            iconUrl: emailIcon,
            title: translate('page.profile.accountSecurity.email.title'),
            description: translate('page.profile.accountSecurity.email.description'),
            addition: user.email,
            // buttonText: translate('page.profile.accountSecurity.email.buttonText'),
            additionActive: "OK",
            // buttonActive: true,
        },
        // {
        //     iconUrl: phoneIcon,
        //     title: "SMS Authentication",
        //     description: "For login, password reset, and change of security settings",
        //     addition: "0273****329",
        //     additionActive: "OK",
        //     buttonText: "Change",
        // },
        // {
        //     iconUrl: identityIcon,
        //     title: "Identity Verification",
        //     description: "Complete verification to increase daily withdrawal limit",
        //     addition: "Unverified",
        //     buttonText: "Verify Now",
        //     additionActive: "WARNING",
        //     buttonActive: true,
        // },
        {
            iconUrl: lockIcon,
            title: translate("page.profile.accountSecurity.password.title"),
            addition: translate("page.profile.accountSecurity.password.addition"),
            buttonText: translate("page.profile.accountSecurity.password.buttonText"),
            additionActive: "OK",
            buttonFunction: () => buttonFunctions.setShowChange(true),
        },
    ]

    const advanced = [
        {
            iconUrl: googleIcon,
            title: translate('page.profile.accountSecurity.2fa.title'),
            description: translate('page.profile.accountSecurity.2fa.description'),
            addition: user.otp ? translate('page.profile.accountSecurity.2fa.addition.verified') : translate('page.profile.accountSecurity.2fa.addition.notVerified'),
            buttonText: translate('page.profile.accountSecurity.2fa.buttonText'),
            additionActive: user.otp ? "OK" : "WARNING",
            buttonActive: user.otp ? false : true,
            buttonFunction: () => buttonFunctions.setShow2Fa(true)
        },
        // {
        //     iconUrl: antiPhishingIcon,
        //     title: "Anti-phishing Code",
        //     description: "After you've successfully set up the anti-phishing code, it will appear in all official emails from Bybit to prevent phishing attempts.",
        //     addition: "Not Yet Configured",
        //     buttonText: "Settings",
        //     additionActive: "WARNING",
        //     buttonActive: true,
        // },
        // {
        //     iconUrl: shieldIcon,
        //     title: "Fund Password",
        //     description: "Used during withdrawal, P2P trading, and other scenarios to conduct security verification.",
        //     buttonText: "Settings",
        //     buttonActive: true,
        // },
        // {
        //     iconUrl: yubiKeyIcon,
        //     title: "YubiKey Authentication",
        //     description: "Protect your account with a YubiKey security key.",
        //     buttonText: "Settings",
        // },
    ]

    // const activity = [
    //     {
    //         iconUrl: laptopIcon,
    //         title: "Trusted Devices Management",
    //         description: "You have 1 trusted devices logged in",
    //         buttonText: "Management",
    //     },
    //     {
    //         iconUrl: sheetIcon,
    //         title: "Account Activities",
    //         description: "Account abnormal? Deactivate an Account",
    //         buttonText: "View",
    //     },
    // ]

	function handleCopyText(id: string) {
		copy(id);
		dispatch(alertPush({ message: ['page.copy.text.success'], type: 'success' }));
	};

  const hideEmail = formatHideEmail(user?.email as string);

    return (
        <div className="td-pg-profile__content__account-security__account-security">
            <div className="td-pg-profile__content__account-security__user-info">
                <div className="td-pg-profile__content__account-security__user-info__credentials">
                    <div className="td-pg-profile__content__account-security__user-info__credentials__avatar">
                        <div className="td-pg-profile__content__account-security__user-info__credentials__avatar__background"></div>
                        {user.email && <div className="td-pg-profile__content__account-security__user-info__credentials__avatar__name">{user.email[0]}</div>}
                    </div>
                    {user.email &&
                            <div className="td-pg-profile__content__account-security__user-info__credentials__email"><span className="mr-2">{isHideEmail ? hideEmail : user.email}</span>
                         { isHideEmail ?  <EyeHideIcon  onClick={()=> setIsHideEmail(false)}/> : <EyeShowIcon  onClick={()=> setIsHideEmail(true)} />}
                            </div>
                    }
                </div>
                <div className="td-pg-profile__content__account-security__user-info__activity-summarize">
                    {activitySummarize.map((item) => (
                        <div
                            key={item.title}
                            className='td-pg-profile__content__account-security__user-info__activity-summarize__item'
                        >
                            <div className="td-pg-profile__content__account-security__user-info__activity-summarize__item__title">{item.title}</div>
                            {item.copy ? (<>
                                <input
                                    className="td-pg-profile__content__account-security__user-info__activity-summarize__item__content"
                                    id='profile-uid'
                                    value={item.content}
                                    readOnly={true}
                                />
                                <img
                                    className='td-pg-profile__content__account-security__user-info__activity-summarize__item__copy-button'
                                    src={copyIcon} alt=""
                                    onClick={() => handleCopyText('profile-uid')}
                                />
                            </>) : <div className="td-pg-profile__content__account-security__user-info__activity-summarize__item__content">{item.content}</div>
                            }
                        </div>
                    ))}
                </div>
            </div>

            {ProfileSection(basic)}
            {ProfileSection(advanced, translate("page.profile.accountSecurity.advance"))}
            {/* {ProfileSection(activity, "Withdaw Security")} */}
        </div>
    )
}