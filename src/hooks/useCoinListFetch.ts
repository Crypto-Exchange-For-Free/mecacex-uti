import { debounce } from "lodash";
import { coinListFetch } from "modules";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export function useCoinListFetch(search: string, page: number, pageSize: number) {
    const dispatch = useDispatch();

    const delayFetch = debounce(() => {
        dispatch(coinListFetch({ search, page }));
    }, 500)

    useEffect(() => {
        delayFetch();
        return delayFetch.cancel;
    }, [search, page]);
}