import '@openware/cryptofont';
import classnames from 'classnames';
import * as React from 'react';
import { Button, InputGroup } from 'react-bootstrap';
import { CustomInput } from '../';
import { copy } from '../../helpers';

export interface CopyableTextFieldProps {
	/**
	 * Text value that will be copied to the clipboard
	 */
	value: string;
	displayValue: string;
	/**
	 * Additional class name for styling. By default element receives `cr-button` class
	 * @default empty
	 */
	className?: string;
	/**
	 * String value that makes copy field be unique
	 */
	fieldId: string;
	/**
	 * @default 'Copy'
	 *  Renders text of the label of copy button component
	 */
	copyButtonText?: string;
	/**
	 * @default 'false'
	 * If true, Button will be disabled.
	 */
	disabled?: boolean;
	label?: string;
}

/**
 * Text field component with ability to copy inner text.
 */
class CopyableTextField extends React.Component<CopyableTextFieldProps> {
	public componentDidMount() {
		if (!this.props.fieldId) {
			throw new Error('CopyableTextField must contain `fieldId` prop');
		}
	}

	public render() {
		const { value, displayValue, className, disabled, fieldId, copyButtonText, label } = this.props;
		const doCopy = () => copy(fieldId);
		const cx = classnames('cr-copyable-text-field', className);
		const copyableHiddenStyle:React.CSSProperties = { position: "absolute" ,left: "-9999px"}
		return (
			<div className={cx}>
				<InputGroup>
				<div style={copyableHiddenStyle}>
				<CustomInput
						id={String(fieldId)}
						readOnly={true}
						inputValue={value}
						handleClick={doCopy}
						type="text"
						isDisabled={disabled}
						label={label || ''}
						defaultLabel={label || ''}
						placeholder={label || ''}
					/>
				</div>
					
					<CustomInput
						id="copy_deposit_display"
						readOnly={true}
						inputValue={displayValue}
						handleClick={doCopy}
						type="text"
						isDisabled={disabled}
						label={label || ''}
						defaultLabel={label || ''}
						placeholder={label || ''}
					/>
					<InputGroup.Append>
						<Button
							style={{
								background: 'var(--main-color)',
								borderRadius: '23.5px',
							}}
							onClick={doCopy}
							disabled={disabled}
							size="lg"
							variant="primary"
						>
							{copyButtonText ? copyButtonText : 'Copy'}
						</Button>
					</InputGroup.Append>
				</InputGroup>
			</div>
		);
	}
}

export { CopyableTextField, copy };
