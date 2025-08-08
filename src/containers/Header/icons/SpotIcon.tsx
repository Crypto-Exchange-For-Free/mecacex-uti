import React from 'react';
import spotIconSrc from "./spot.svg";

export function SpotIcon({className}: React.SVGProps<SVGSVGElement>) {
    return (
        <img src={spotIconSrc} className={className} />

    )
}
