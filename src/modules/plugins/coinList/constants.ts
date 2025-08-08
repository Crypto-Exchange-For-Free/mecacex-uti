import { RequestOptions } from "api";

export const COIN_LIST_DATA = "COIN_LIST_DATA";
export const COIN_LIST_FETCH = "COIN_LIST_FETCH";
export const COIN_LIST_ERROR = "COIN_LIST_ERROR";

export const COIN_LIST_DETAIL_DATA = "COIN_LIST_DETAIL_DATA";
export const COIN_LIST_DETAIL_FETCH = "COIN_LIST_DETAIL_FETCH";
export const COIN_LIST_DETAIL_ERROR = "COIN_LIST_DETAIL_ERROR";

export const COIN_LIST_PAGE_SIZE = 50;
export const MOBILE_COIN_LIST_PAGE_SIZE = 50;

export const coinListRequestOptions: RequestOptions = {
    apiVersion: "coinList",
}