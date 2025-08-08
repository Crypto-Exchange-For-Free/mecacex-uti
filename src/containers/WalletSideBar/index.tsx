import React, { useState, useEffect } from 'react';
import { useTranslate } from 'hooks/useTranslate';
import SpotIcon from 'assets/icons/SpotIcon';
import ArrowUp from 'assets/icons/ArrowUp';
import ArrowDown from 'assets/icons/ArrowDown';
import appRouter from 'routes/AppRoute';
import classNames from 'classnames';
import TransactionIcon from 'assets/icons/TransactionIcon';
import { useSelector } from 'react-redux';
import { selectAllChildCurrencies, selectCurrencies, selectWallets, Wallet } from 'modules';
import maxBy from 'lodash/maxBy';
import NP from 'number-precision';

interface PropInterface {
    active?: number;
    childActive?: number;
}

export function WalletSideBar({ active = 0, childActive = 0 }: PropInterface) {
    const translate = useTranslate();
    const [openIndices, setOpenIndices] = useState<number[]>([active]);

    const wallets = useSelector(selectWallets);
    const allChildCurrencies = useSelector(selectAllChildCurrencies);
    const currencies = useSelector(selectCurrencies);

    const topCoin = maxBy(wallets.filter((wallet: Wallet) =>
        !allChildCurrencies.map(cur => cur.id).includes(wallet.currency) &&
        wallet.type === 'coin'
    ), (wallet: Wallet) => {
        const total = NP.plus(wallet.balance || 0, wallet.locked || 0);
        const priceCurrencyCoin = currencies.find(currency => currency.id === wallet.currency)?.price;
        const USDTvalue = priceCurrencyCoin && NP.times(priceCurrencyCoin, total);
        return USDTvalue;
    });

    const items = [
        {
            parent: {
                icon: <SpotIcon />,
                label: translate('page.wallet.sidebar.spot'),
            },
            childItems: [
                {
                    label: translate('page.wallet.sidebar.assets'),
                    url: '/wallets',
                },
                {
                    label: translate('page.wallet.sidebar.deposit'),
                    url: `/wallets/deposit/coin/${topCoin?.currency ?? 'btc'}`,
                },
                {
                    label: translate('page.wallet.sidebar.withdraw'),
                    url: `/wallets/withdraw/coin/${topCoin?.currency ?? 'btc'}`,
                },
            ],
        },
        {
            parent: {
                icon: <TransactionIcon />,
                label: translate('page.wallet.sidebar.transaction.history'),
            },
            childItems: [
                {
                    label: translate('page.wallet.sidebar.transaction.deposit'),
                    url: '/wallets/transaction/deposit',
                },
                {
                    label: translate('page.wallet.sidebar.transaction.withdraw'),
                    url: '/wallets/transaction/withdraw',
                },
            ],
        },
    ];

    const handleToggleSidebar = (index: number) => {
        setOpenIndices(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const handleTabClick = (url: string) => {
        appRouter.redirectTo(url);
    };

    useEffect(() => {
        setOpenIndices([active]);
    }, [active]);

    const renderSideBar = () => {
        return items.map((item, parentIndex) => {
            const { parent, childItems } = item;
            const isExpanded = openIndices.includes(parentIndex);
            const activeTabClass = classNames('wallet-sidebar__title__label', {
                active: isExpanded,
            });

            const sidebarListClass = classNames('wallet-sidebar__list', {
                collapsed: !isExpanded,
                expanded: isExpanded,
            });
            const walletSidebarTitleClass = classNames('wallet-sidebar__title', {
                radius: !isExpanded,
            });

            return (
                <div className='wallet-sidebar__item' key={parent.label}>
                    <div className={walletSidebarTitleClass} onClick={() => handleToggleSidebar(parentIndex)}>
                        <div className='d-flex'>
                            <span className='mr-2'>{parent.icon}</span>
                            <p className={activeTabClass}>{parent.label}</p>
                        </div>
                        {isExpanded ? <ArrowUp /> : <ArrowDown />}
                    </div>

                    <div className={sidebarListClass}>
                        {childItems.map((childItem, childIndex) => (
                            <div
                                onClick={() => handleTabClick(childItem.url)}
                                className={`wallet-sidebar__list__item${
                                    parentIndex === active && childIndex === childActive
                                        ? '--active'
                                        : ''
                                }`}
                                key={childItem.label}
                            >
                                <div className='wallet-sidebar__list__item__label d-flex justify-content-between align-items-center'>
                                    {childItem.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
        });
    };

    return <div className='wallet-sidebar'>{renderSideBar()}</div>;
}
