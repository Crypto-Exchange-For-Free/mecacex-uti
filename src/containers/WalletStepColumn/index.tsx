import React from "react";
import tickIcon from "./assets/tick.svg"

interface Props {
    activeStep: number
}

export function WalletStepColumn({activeStep}: Props) {
    return (
        <div className="wallet-step-column">
            {[1, 2, 3].map((step) => {
                if (step <= activeStep) return (
                    <div className="wallet-step-column__item" key={step}>
                        <img src={tickIcon} alt="image" className="wallet-step-column__item__icon" />
                    </div>
                );
                return (
                    <div className="wallet-step-column__item" key={step}>
                        <span>{step}</span>
                    </div>
                );
            })}
        </div>
    )
}