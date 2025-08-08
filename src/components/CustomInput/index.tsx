import * as React from 'react';
import { FormControl, InputGroup, Button } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

export interface CustomInputProps {
	type: string;
	label: string;
	defaultLabel: string;
	handleChangeInput?: (value: string) => void;
	inputValue: string | number;
	handleFocusInput?: () => void;
	placeholder: string;
	classNameLabel?: string;
	classNameInput?: string;
	autoFocus?: boolean;
	onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
	readOnly?: boolean;
	id?: string;
	handleClick?: (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => void;
	isDisabled?: boolean;
	labelVisible?: boolean;
	isInvalid?: boolean;
}

interface OnChangeEvent {
	target: {
		value: string;
	};
}

type Props = CustomInputProps;

interface State {
	showPassword: boolean;
}

class CustomInput extends React.Component<Props, State> {
	constructor(props: Props) {
		super(props);
		this.state = {
			showPassword: false,
		};
	}

	public render() {
		const {
			label,
			labelVisible,
			placeholder,
			defaultLabel,
			inputValue,
			classNameLabel,
			type,
			autoFocus,
			readOnly,
			id,
			handleClick,
			isDisabled,
			onKeyPress,
			isInvalid,
			classNameInput,
		} = this.props;

		const { showPassword } = this.state;

		return (
			<div className="custom-input">
				<label className={classNameLabel}>{(labelVisible || inputValue) && (label || defaultLabel)}</label>
				<InputGroup size="lg">
					<FormControl
						className={classNameInput || ''}
						size="lg"
						type={showPassword && type === 'password' ? 'text' : type}
						value={inputValue.toString()}
						placeholder={placeholder}
						autoFocus={autoFocus}
						onFocus={this.props.handleFocusInput}
						onBlur={this.props.handleFocusInput}
						onChange={e => this.handleChangeValue(e)}
						readOnly={readOnly}
						id={id}
						onClick={handleClick}
						disabled={isDisabled}
						onKeyPress={onKeyPress}
						isInvalid={isInvalid}
					/>
				</InputGroup>
				{type === 'password' && (
					<div className="custom-input-eye" onClick={this.toggleShowPassword}>
						{showPassword ? <FaEye fontSize={15} /> : <FaEyeSlash fontSize={15} />}
					</div>
				)}
			</div>
		);
	}

	private handleChangeValue = (e: OnChangeEvent) => {
		this.props.handleChangeInput && this.props.handleChangeInput(e.target.value);
	};

	private toggleShowPassword = () => {
		this.setState(prevState => ({
			showPassword: !prevState.showPassword,
		}));
	};
}

export { CustomInput };
