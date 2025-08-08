import React, { useState } from "react";
import eye from "./assets/eye.svg";
import eyeSlash from "./assets/eyeSlash.svg";

interface EyeToggleProps {
    className?: string,
    style?: any,
    handleClick?: any
    initSlash?: boolean
}

export function EyeToggle({className = "", style, handleClick = () => {}, initSlash = false}: EyeToggleProps) {
    const [slash, setSlash] = useState(initSlash);
    return (
        <div
            className={`eye-toggle ${className}`}
            style={style}
            onClick={() => {
                setSlash(!slash);
                handleClick();
            }}
        >
            <img src={slash ? eyeSlash : eye} alt="icon" className="eye-toggle__image" />
        </div>
    )
}