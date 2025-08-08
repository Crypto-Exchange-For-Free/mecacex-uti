import { useDispatch } from "react-redux";
import React, { useEffect } from 'react';
import { OurTeamProfileFetchAction, ourTeamProfileFetch } from "modules";

export function useOurTeamProfileFetch(payload: OurTeamProfileFetchAction['payload']) {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(ourTeamProfileFetch(payload));
    }, [])
}