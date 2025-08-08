import { InputAmount } from 'components/InputAmount';
import React from 'react';

export enum InputType {
    AMOUNT = 'AMOUNT',
    NORMAL = 'NORMAL',
}
interface AppInputProps
    extends React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> {
    type: InputType;
    labelText: string;
    unitText: string;
}

/**
 * A reusable input component with optional label and unit text.
 *
 * @param {InputType} type - The type of input (NORMAL or AMOUNT).
 * @param {string} labelText - The text to display as the input label.
 * @param {string} unitText - The text to display as the input unit.
 * @param {React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>} props - Additional props to pass to the input element.
 * @return {JSX.Element} The rendered input component.
 */

const AppInput = ({
    type = InputType.NORMAL,
    labelText,
    unitText,
    ...props
}: Partial<AppInputProps>) => {
    const renderInput = () => {
        switch (type) {
            case InputType.AMOUNT:
                return (
                    //@ts-ignore
                    <InputAmount type='text' className='form-control app-input-text' {...props} />
                );

            default:
                return <input type='text' className='form-control app-input-text' {...props} />;
        }
    };

    return (
        <div className='input-group mb-3 app-input'>
            {labelText && (
                <div className='input-group-prepend'>
                    <span className='input-group-text app-input-text d-flex align-items-center text-right'>
                        {labelText}
                    </span>
                </div>
            )}
            {renderInput()}
            {unitText && (
                <div className='input-group-append   d-flex justify-content-end align-items-center'>
                    <span className='input-group-text app-input-text'> {unitText}</span>
                </div>
            )}
        </div>
    );
};

export default AppInput;
