import { useDispatch } from "react-redux";
import React, { useEffect } from 'react';
import { ourTeamFetch } from "modules";

export function useOurTeamFetch() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(ourTeamFetch());
    }, [])
}