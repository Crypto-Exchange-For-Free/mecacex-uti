import { Select, SelectProps } from 'antd';
import { SelectValue } from 'antd/lib/select';
import { EmptyData } from 'components/EmptyData';
import React from 'react';
import classNames from 'classnames';
import { isEqual } from 'lodash';

//TODO: WILL STYLE COMMON IT
export type AppOptions<T = unknown> = SelectProps<T>['options'];
const AppSelect = <T extends SelectValue>(props: SelectProps<T>) => {
    let { className, ...defaultProps } = props;
    className = classNames('app-select', props.className);
    return (
        <Select
            notFoundContent={<EmptyData inSelection />}
            className={className}
            {...defaultProps}
        />
    );
};

export default React.memo(AppSelect, isEqual);
