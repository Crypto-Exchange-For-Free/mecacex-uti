import React from 'react';

interface ToggleIconProps extends React.SVGProps<SVGSVGElement> {
    expend?: boolean;
}
const ToggleIcon = ({ expend, ...defaultProps }: ToggleIconProps) => {
    const dCollapse =
        'M12.2657 0.249826C11.9533 -0.0713717 11.6273 0.00891814 11.1343 0.00892031L6.5 0.00892023L1.86569 0.00892023C1.15455 0.00892023 1.04673 -0.0713718 0.734315 0.249826C0.421895 0.571024 0.421895 1.09179 0.734315 1.41299L5.93431 6.7591C6.24673 7.0803 6.75327 7.0803 7.06568 6.7591L12.2657 1.41299C12.5781 1.09179 12.5781 0.571024 12.2657 0.249826Z';
    const dExpend =
        'M0.734315 6.75017C1.04673 7.07137 1.37273 6.99108 1.86569 6.99108L6.5 6.99108L11.1343 6.99108C11.8455 6.99108 11.9533 7.07137 12.2657 6.75017C12.5781 6.42898 12.5781 5.90821 12.2657 5.58701L7.06568 0.2409C6.75327 -0.0802984 6.24673 -0.0802984 5.93431 0.2409L0.734315 5.58701C0.421895 5.90821 0.421895 6.42898 0.734315 6.75017Z';
    return (
        <svg
            width='13'
            height='7'
            viewBox='0 0 13 7'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            {...defaultProps}
            cursor='pointer'
        >
            <path
                fill-rule='evenodd'
                clip-rule='evenodd'
                d={expend ? dExpend : dCollapse}
                fill='#677185'
            />
        </svg>
    );
};

export default ToggleIcon;
