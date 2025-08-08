import { copy } from 'helpers';
import { alertPush } from 'modules';
import React from 'react';
import { useDispatch } from 'react-redux';

export function ProfileTradingViewAlert() {
    const dispatch = useDispatch();

    const rows = [
        {
            label: "Set alerts on TradingView with our webhook URL.",
            content: "https:/www.MecaCex.com/r/3woefjnwffw0r92-ridpqmlc7848",
            buttonText: "Copy URL",
        },
        {
            label: "Copy and paste this template into the alert message box.",
            content: "exchange={{exchange}}, ticker={{ticker}}, price={{close}},[ Your optional message goes here ]",
            buttonText: "Copy",
        },
    ]

    function handleCopyText(id: string) {
		copy(id);
		dispatch(alertPush({ message: ['page.copy.text.success'], type: 'success' }));
	};

    return (
        <div className="td-pg-profile__content__trading-alerts">
            <div className="td-pg-profile__content__trading-alerts__title">Trading View Alerts</div>
            {rows.map((item, index) => (
                <div className="td-pg-profile__content__trading-alerts__row">
                    <div className="td-pg-profile__content__trading-alerts__row__label">
                        {index + 1}. {item.label}
                    </div>
                    <input
                        className="td-pg-profile__content__trading-alerts__row__content"
                        value={item.content}
                        id={`trading-view-alerts-${index}`}
                        readOnly={true}
                    />
                    <div
                        className="td-pg-profile__content__trading-alerts__row__button"
                        onClick={() => handleCopyText("trading-view-alerts-" + index)}
                    >{item.buttonText}</div>
                </div>
            ))}
        </div>
    )
}