import React from 'react';
import classNames from 'classnames';
interface AppButtonProps
    extends React.DetailedHTMLProps<
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        HTMLButtonElement
    > {
    variant?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'danger'
        | 'warning'
        | 'info'
        | 'light'
        | 'dark';
}
const AppButton = ({ variant = 'primary', ...props }: AppButtonProps) => {
    //TODO STYLE FOR BUTTON
    const className = classNames('app-button', `app-button--${variant}`, props.className);
    return <button {...props} className={className} />;
};

export default AppButton;
