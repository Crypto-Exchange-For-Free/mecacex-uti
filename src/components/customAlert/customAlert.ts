import styled from 'styled-components';
import { Alert } from 'antd';

const colors = {
	error: '#c52a4e',
	success: '#4dbe77',
	background: '#191919',
};

const CustomAlert = styled(Alert)<{ alertType?: string }>`
	&.ant-alert {
		background-color: ${colors.background} !important;
		border-right: none;
		border-top: none;
		border-bottom: none;

		${({ alertType }) =>
			alertType === 'error' &&
			`
      border-radius: 0 5px 5px 0;
      border-left: 2px solid ${colors.error};
      color: ${colors.error} !important;
    `}

		${({ alertType }) =>
			alertType === 'success' &&
			`
     border-radius: 0 5px 5px 0;
     border-left: 2px solid ${colors.success};
      color: ${colors.success} !important;
    `}
	}

	.ant-alert-message,
	.ant-alert-description,
	.ant-alert-icon {
		${({ alertType }) =>
			alertType === 'error' &&
			`
      color: ${colors.error} !important;
    `}

		${({ alertType }) =>
			alertType === 'success' &&
			`
      color: ${colors.success} !important;
    `}
	}
`;

export default CustomAlert;
