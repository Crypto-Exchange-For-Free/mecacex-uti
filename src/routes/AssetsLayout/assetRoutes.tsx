import React, { ReactNode } from "react";
import { SpotIcon } from "containers/WalletSideBar/assets";
import TransactionIcon from "containers/WalletSideBar/assets/TransactionIcon";
import { WalletScreen } from "screens/WalletScreen";
import DepositScreen from "screens/DepositScreen/DepositScreen";
import { WithdrawScreen } from "screens";
import TransactionDeposit from "screens/Transaction/TransactionDeposit";
import TransactionWithdraw from "screens/Transaction/TransactionWithdraw";
import { KeyLanguage } from "translations";
import { BankOutlined, ArrowDownOutlined, ArrowUpOutlined, TransactionOutlined, WalletOutlined } from '@ant-design/icons';  // Ant Design Icons

export type AssetRouteItem = {
    key: string;
    label: KeyLanguage; // message ID
    path: string;
    to: string;
    component: () => JSX.Element;
    icon?: ReactNode;
  };
  
  export type AssetRouteGroup = {
    section: KeyLanguage; // message ID
    icon: ReactNode;
    items: AssetRouteItem[];
  };
  
export const assetRoutes: AssetRouteGroup[] = [
    {
        section: 'page.wallet.sidebar.spot',
        icon: <SpotIcon/>,
        items: [
            {
              key: "/wallets",
              label:  'page.header.navbar.assets',
              path: "/wallets",
              to: "/wallets",
              component:() =><WalletScreen/>,
              icon: <WalletOutlined /> 
            },
            {
              key: "/wallets/deposit/coin/:currency_id",
              label:'page.wallet.sidebar.deposit',
              to: "/wallets/deposit/coin/BTC",
              path: "/wallets/deposit/coin/:currency_id",
              component:()=> <DepositScreen/>,
              icon: <ArrowDownOutlined /> // Deposit icon
            },
            {
              key: "/wallets/withdraw/coin/:currency_id",
              label:  'page.wallet.sidebar.withdraw',
              to: "/wallets/withdraw/coin/BTC",
              path: "/wallets/withdraw/coin/:currency_id",
              component: ()=><WithdrawScreen/>,
              icon: <ArrowUpOutlined /> // Withdraw icon
            },
          ],
    },
    {
        section: 'page.wallet.sidebar.transaction.history',
        icon: <TransactionIcon/>,
        items: [
            {
                key: "/wallets/transaction/deposit",
                label: 'page.wallet.sidebar.transaction.deposit',
                to: "/wallets/transaction/deposit",
                path: "/wallets/transaction/deposit",
                component: ()=> <TransactionDeposit/>,
                icon: <BankOutlined /> // Transaction Deposit icon
            },
            {
                key: "/wallets/transaction/withdraw",
                label:  'page.wallet.sidebar.transaction.withdraw',
                to: "/wallets/transaction/withdraw",
                path: "/wallets/transaction/withdraw",
                component: ()=> <TransactionWithdraw/>,
                icon: <TransactionOutlined /> // Transaction Withdraw icon
            }
        ],
    },
];
