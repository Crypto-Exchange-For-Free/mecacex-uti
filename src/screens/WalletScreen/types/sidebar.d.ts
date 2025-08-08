import { BUTTONS_HEADER, TABLIST } from '../constants';

type TSidebar = typeof TABLIST[number];
type TWalletHeader = typeof BUTTONS_HEADER[number];
interface IWalletContext {
	currentTabSidebar: TSidebar;
	currentTabHeader: TWalletHeader;
}
