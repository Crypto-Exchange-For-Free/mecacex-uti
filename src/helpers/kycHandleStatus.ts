
export const checkVerifyButtonDisabled = (status: string) => {
    switch (status) {
        case 'unsent':
        case 'failed':
            return false;

        default:
            return true;
    }
};
export const getKycStatusText = (status: string) => {
	switch (status) {
		case 'unsent':
			return 'Unverified';
		case 'failed':
			return 'Failed';
		case 'process':
			return 'Processing';
		case 'verify':
			return 'Verified';
		case 'blocked':
			return 'Blocked';
		default:
			return 'Unavailable';
	}
};
export const getKycButtonText = (status: string) => {
	switch (status) {
		case 'unsent':
			return 'Verify';
		case 'failed':
			return 'Verify';
		case 'process':
			return 'Processing';
		case 'verify':
			return 'Verified';
		case 'blocked':
			return 'Blocked';
		default:
			return 'Unavailable';
	}
};