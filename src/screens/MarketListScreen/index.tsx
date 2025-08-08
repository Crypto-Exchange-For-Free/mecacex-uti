import * as React from 'react';

import MarketOverview from 'containers/MarketOverview';
import MarketsList from 'containers/MarketsList';

const MarketListScreen = () => {
    return (
        <div id='marketList'>
            <MarketOverview />
            <div style={{ marginTop: 60 }}>
                <MarketsList />
            </div>
        </div>
    );
};

export default React.memo(MarketListScreen);
