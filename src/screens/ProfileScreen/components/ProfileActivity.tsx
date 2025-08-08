import { getUserAgentBrowserAndDevice } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';
import { UserActivityDataInterface } from 'modules';
import React from 'react';

export function ProfileActivity( {userActivity } :{userActivity: UserActivityDataInterface[] } )  {
    const translate = useTranslate();

    return (
        <div className="td-pg-profile__content__audit">
            <div className="td-pg-profile__content__audit__title">{translate('page.profile.nav.activity')}</div>
            <table className="td-pg-profile__content__audit__table">
                <thead className="td-pg-profile__content__audit__table__header">
                    <td>{translate('page.profile.activity.table.header.action')}</td>
                    <td>{translate('page.profile.activity.table.header.result')}</td>
                    <td>{translate('page.profile.activity.table.header.ip')}</td>
                    <td>{translate('page.profile.activity.table.header.date')}</td>
                </thead>
                {userActivity.map((item) => (
                    <tr className="td-pg-profile__content__audit__table__row">
                        <td>{item.action}</td>
                        <td>{getUserAgentBrowserAndDevice(item.user_agent as string).browserName}/{item.result.charAt(0).toLocaleUpperCase() + item.result.substring(1)}</td>
                        <td>{item.user_ip}</td>
                        <td>{item.created_at.substring(0, 10)}, {item.created_at.substring(11, 19)}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}