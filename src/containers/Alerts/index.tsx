import * as React from 'react';
import FadeIn from 'react-fade-in';
import { injectIntl } from 'react-intl';
import { connect, MapDispatchToPropsFunction } from 'react-redux';
import { IntlProps } from '../../index';
import { alertDelete, alertDeleteByIndex, AlertState, RootState, selectAlertState } from '../../modules';
import CustomAlert from 'components/customAlert/customAlert';
import { CheckOutlined, CloseCircleOutlined } from '@ant-design/icons';

interface ReduxProps {
	alerts: AlertState;
}

interface DispatchProps {
	alertDelete: typeof alertDelete;
	alertDeleteByIndex: typeof alertDeleteByIndex;
}

type Props = ReduxProps & DispatchProps & IntlProps;

class AlertComponent extends React.Component<Props> {
	public deleteAlertByIndex = (key: number) => {
		this.props.alertDeleteByIndex(key);
	};

	public translate = (id: string) => {
		return id ? this.props.intl.formatMessage({ id }) : '';
	};
	public getAlertIcon(type) {
		switch (type) {
			case 'error':
				return <CloseCircleOutlined />;
			case 'success':
				return <CheckOutlined />;
			default:
				return;
		}
	}
	public render() {
		return (
			<div className="pg-alerts">
				{this.props.alerts.alerts.map(w =>
					w.message.map((msg, index) => (
						<FadeIn key={index}>
							<div onClick={() => this.deleteAlertByIndex(index)}>
								<CustomAlert
									message={
										w.code ? `${this.translate(msg)}  ${w.code.toString(10)} ` : `${this.translate(msg)}`
									}
									// @ts-ignore
									type={w.type}
									alertType={w.type}
									icon={this.getAlertIcon(w.type)}
									showIcon
								/>
							</div>
						</FadeIn>
					)),
				)}
			</div>
		);
	}
}

const mapStateToProps = (state: RootState): ReduxProps => ({
	alerts: selectAlertState(state),
});

const mapDispatchToProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
	alertDelete: () => dispatch(alertDelete()),
	alertDeleteByIndex: payload => dispatch(alertDeleteByIndex(payload)),
});

export const Alerts = injectIntl(connect(mapStateToProps, mapDispatchToProps)(AlertComponent)) as React.FunctionComponent;
