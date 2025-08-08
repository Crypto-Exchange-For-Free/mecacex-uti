import * as React from 'react';
import { useDispatch } from 'react-redux';
import { ethFeeFetch } from '../modules';
import useDeepEffect from './useDeepEffect';

export const useEthFeeFetch = () => {
    const dispatch = useDispatch();

    useDeepEffect(() => {
        dispatch(ethFeeFetch());
    }, [dispatch]);
};
