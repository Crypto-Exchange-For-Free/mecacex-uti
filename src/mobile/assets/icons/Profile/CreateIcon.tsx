import React from 'react';

export function CreateIcon({className}: React.SVGProps<SVGSVGElement>) {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <path d="M9 4.5L9 13.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
            <path d="M13.5 9L4.5 9" stroke="white" stroke-width="2" stroke-linecap="round"/>
        </svg>
    )
}