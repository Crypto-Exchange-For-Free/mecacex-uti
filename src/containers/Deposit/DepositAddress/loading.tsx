import { LoadingGif } from 'components/LoadingGif';
import React from 'react';

export const DepositLoading = React.memo((props: { show: boolean }) => {
	return (
		<div hidden={!props.show} className="react-tabs__loading" style={{backgroundColor: "var(--body-background-color)"}}>
			<LoadingGif />
		</div>
	);
});
