import React from 'react';
import { IWalletContext } from '../types/sidebar';

export const WalletContext = React.createContext<
	IWalletContext & {
		handleChange: (value: Partial<IWalletContext>) => void;
	}
>({
	currentTabSidebar: 'spot',
	currentTabHeader: 'coin',
	handleChange: (value: Partial<IWalletContext>) => {},
});
