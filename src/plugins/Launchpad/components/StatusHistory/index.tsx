import React from 'react';
import { useTranslate } from 'hooks/useTranslate';
import { IStatusHistory } from 'modules/plugins/launchpad';

interface StatusHistoryProps {
    status: IStatusHistory;
    error?: string;
}

const StatusHistory: React.FC<StatusHistoryProps> = ({ status, error }) => {
    const transition = useTranslate();

    const statusHistoryMap: Record<IStatusHistory, string> = {
        pending: transition('page.launchpad.status.pending'),
        completed: transition('page.launchpad.status.success'),
        failed: transition('page.launchpad.status.failed'),
    };

    return (
        <div className={`form-history__tooltip form-history__tooltip--${status}`}>
            {statusHistoryMap[status]}
            {error && <div className='form-history__tooltip__error'>{error}</div>}
        </div>
    );
};

export default React.memo(StatusHistory);
