import classNames from 'classnames';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual } from 'lodash';
import { selectMobileDeviceState } from 'modules';
import React from 'react';
import { useSelector } from 'react-redux';
import empty from '../../assets/images/empty.png';
interface EmptyDataProps
    extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
    text?: string;
    imageClassName?: string;
    imageStyle?: React.CSSProperties;
    inSelection?: boolean;
}
export const EmptyData = React.memo((props: EmptyDataProps) => {
    const { text, imageClassName, imageStyle, className, inSelection } = props;
    const isMobileDevice = useSelector(selectMobileDeviceState);

    const translate = useTranslate();

    const classnames = classNames(
        'd-flex w-100 mt-4 flex-column justify-content-center align-items-center empty-data',
        className,
    );

    const styleDefaultImg = (() => {
        if (inSelection) {
            return {
                width: isMobileDevice ? '2rem' : '3rem',
                height: isMobileDevice ? '2rem' : '3rem',
            };
        }
        return {
            width: isMobileDevice ? '3rem' : '5rem',
            height: isMobileDevice ? '3rem' : '5rem',
        };
    })();

    return (
        <div
            style={{
                padding: '1rem 0',
                ...props.style,
            }}
            {...props}
            className={classnames}
        >
            <img
                src={empty}
                alt='empty'
                style={{
                    ...styleDefaultImg,
                    ...imageStyle,
                }}
                className={imageClassName}
            />
            <div
                style={{
                    marginTop: '1rem',
                    fontSize: 'var(--fs-text)',
                    color: '#969AAB',
                }}
            >
                <span> {text ? text : translate('page.stake.body.noData')}</span>
            </div>
        </div>
    );
}, isEqual);
