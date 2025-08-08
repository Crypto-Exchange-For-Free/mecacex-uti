import React from 'react';

const ShareIcon = ({ onClick }: React.SVGProps<SVGSVGElement>) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="15"
            fill="none"
            viewBox="0 0 17 15"
        >
            <path
                fill="#868E9B"
                d="m16.225 6.693-5.5 4.72c-.47.405-1.22.062-1.22-.563V8.13c-4.874.063-6.937 1.25-5.53 5.782.156.5-.47.906-.875.594-1.375-1-2.594-2.906-2.594-4.813 0-4.75 3.969-5.78 9-5.843V1.38c0-.655.75-1 1.219-.593l5.5 4.719c.343.344.343.875 0 1.187"
            ></path>
        </svg>
    );
};

export default ShareIcon;
