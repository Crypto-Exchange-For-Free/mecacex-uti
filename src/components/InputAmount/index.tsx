import { formatNumber } from 'helpers';
import _isEqual from 'lodash/isEqual';
import React from 'react';

interface InputAmountProps
    extends React.DetailedHTMLProps<
        React.InputHTMLAttributes<HTMLInputElement>,
        HTMLInputElement
    > {}
function InputAmountComponent(props: InputAmountProps) {
    const { value, onChange } = props;
    return (
        <input
            {...props}
            type='text'
            value={formatNumber(value as string, { type: 'input' }) }
            onChange={event => {
                event.target.value = event.target.value.replace(/,/g, '');
                onChange && onChange(event);
            }}
        />
    );
}
const InputAmount = React.memo(InputAmountComponent, _isEqual);

export { InputAmount };