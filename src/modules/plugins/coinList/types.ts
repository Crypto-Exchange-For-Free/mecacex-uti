import { COIN_LIST_DATA, COIN_LIST_DETAIL_DATA, COIN_LIST_DETAIL_ERROR, COIN_LIST_DETAIL_FETCH, COIN_LIST_ERROR, COIN_LIST_FETCH } from "./constants";

type Status = 'initial' | 'loading' | 'success' | 'failure';

export interface CoinListFetchPayload {
    page?: number,
    pageSize?: number
    search?: string
}

export enum SocialType {
    REDDIT = "reddit",
    DISCORD = "discord",
    TELEGRAM = "telegram",
    COINGECKO = "coingecko",
    COINMARKETCAP = "coinmarketcap",
    COINPAPRIKA = "coinpaprika",
    TWITTER = "twitter",
    LINK = "link",
}

export interface TokenSocial {
    id: string,
    tokenId: string,
    url: string,
    socialType: string,
}

export interface CoinDetail {
    id: string
    currencyId: string
    title: string
    information: string
    officialWebsite: string
    releaseDate: Date
    maximumSupply: number
    position: number
    createdAt: Date
    updatedAt: Date
    blockchainType: string
    blockchainExplorerDisplay: string
    blockchainExplorerUrl: string
    tokenSocials: TokenSocial[]
}

export interface CoinListState {
    status: Status
    loading: boolean
    coinList: CoinDetail[]
    totalPageCount: number
}

export interface CoinListFetchAction {
    type: typeof COIN_LIST_FETCH
    payload?: CoinListFetchPayload
}

export interface CoinListDataAction {
    type: typeof COIN_LIST_DATA
    payload: {
        tokens: CoinDetail[],
        totalPageCount: number
    }
}

export interface CoinListErrorAction {
    type: typeof COIN_LIST_ERROR
}

export type CoinListAction = CoinListFetchAction | CoinListDataAction | CoinListErrorAction;

export interface CoinListDetailState {
    status: Status
    loading: boolean
    coinListDetail: CoinDetail
}

export interface CoinListDetailFetchAction {
    type: typeof COIN_LIST_DETAIL_FETCH
    payload: string
}

export interface CoinListDetailDataAction {
    type: typeof COIN_LIST_DETAIL_DATA
    payload: CoinDetail
}

export interface CoinListDetailErrorAction {
    type: typeof COIN_LIST_DETAIL_ERROR
}

export type CoinListDetailAction = CoinListDetailFetchAction | CoinListDetailDataAction | CoinListDetailErrorAction;
