import classnames from 'classnames';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { CopyableTextField } from '..';
import { QRCode } from '../QRCode';
/* import { isMobile } from 'react-device-detect'; */
import qrIcon from './assets/qrcode.svg';
import { useOnClickOutside } from 'hooks/useOnClickOutside';
import { shortenString } from 'helpers/shortenString';
import { Sizeptions, useResize } from 'hooks/useResize';
const ADDRESS_GET_FROM_START = 20;
const ADDRESS_GET_FROM_END = 15;
const INPUT_GAP = 35;
export interface DepositCryptoProps {
	/**
	 * Data which is used to generate QR code
	 */
	data: string;
	/**
	 * Define if wallet account has been activated
	 */
	isAccountActivated: boolean;
	/**
	 * Generate wallet address for selected wallet
	 */
	handleGenerateAddress: () => void;
	/**
	 * Data which is used to display error if data is undefined
	 */
	error: string;
	/**
	 * Defines the size of QR code component.
	 * @default 118
	 */
	dimensions?: number;
	/**
	 *  Renders text of a component
	 */
	textConfirmation?: string;
	textMinDeposit?: string;
	textNote?: string;
	textDepositFee?: string;
	/**
	 * @default 'Deposit by Wallet Address'
	 * Renders text of the label of CopyableTextField component
	 */
	copiableTextFieldText?: string;
	/**
	 * @default 'Copy'
	 *  Renders text of the label of copy button component
	 */
	copyButtonText?: string;
	/**
	 * Renders text alert about success copy address
	 */
	handleOnCopy: () => void;
	/**
	 * @default 'false'
	 * If true, Button in CopyableTextField will be disabled.
	 */
	disabled?: boolean;
	/**
	 * Generate address button label
	 */
	buttonLabel?: string;

	wallet_index: number;
}

/**
 *  Component that displays wallet details that can be used to deposit cryptocurrency.
 */
const DepositCrypto: React.FunctionComponent<DepositCryptoProps> = (props: DepositCryptoProps) => {
	/* const QR_SIZE = isMobile ? 80 : 118; */
	const QR_SIZE = 200;
	const {
		data,
		dimensions,
		error,
		copiableTextFieldText,
		copyButtonText,
		handleOnCopy,
		disabled,
		handleGenerateAddress,
		buttonLabel,
		isAccountActivated,
		wallet_index,
	} = props;
	const size = dimensions || QR_SIZE;
	const onCopy = !disabled ? handleOnCopy : undefined;
	const className = classnames({ 'cr-copyable-text-field__disabled': data === '' });

	const [showQRCode, setShowQRCode] = React.useState(false);

	const qrRef = React.useRef<HTMLDivElement>(null);
	useOnClickOutside(qrRef, () => setShowQRCode(false))

	const copyRef = React.useRef<HTMLFormElement>(null);
	const copyValueRef = React.useRef<HTMLDivElement>(null);
	const [isShotenAddress, setIsShotenAddress] = React.useState(true);
	const inputWidth = useResize(copyRef, Sizeptions.ElementWidth);
	const contentWidth = copyValueRef.current?.scrollWidth;
	React.useEffect(()=> {
		if ( inputWidth &&  contentWidth ) setIsShotenAddress( ( inputWidth - INPUT_GAP ) < contentWidth  )
	}, [inputWidth])
	const getContent = () => {
		const shortenDepositAddress = isShotenAddress ? shortenString(data, ADDRESS_GET_FROM_START, ADDRESS_GET_FROM_END) : data;
		if (isAccountActivated) {
			return (
				<>
					<div className="d-flex justify-content-center"></div>
					<div className='cr-deposit-crypto__address'>
						<div className="cr-deposit-crypto__address__label">
							Address
						</div>
						<form ref={copyRef} className={'cr-deposit-crypto__copyable'}>
							<fieldset className={'cr-copyable-text-field'} onClick={onCopy}>
								<CopyableTextField
									className={'cr-deposit-crypto__copyable-area'}
									value={data ? data : error}
									displayValue={data ? shortenDepositAddress: error}
									fieldId={data ? 'copy_deposit_' + wallet_index : 'copy_deposit_2'}
									copyButtonText={copyButtonText}
									disabled={disabled}
									// label={copiableTextFieldText ? copiableTextFieldText : 'Deposit by Wallet Address'}
								/>
								<div className='cr-deposit-crypto__copyable-getwidth'  ref={copyValueRef}>{data}</div>							
							</fieldset>
						</form>
					</div>
					<div ref={qrRef} className="cr-deposit-crypto__qr-code">
						<div className="cr-deposit-crypto__qr-code__wrapper">
							<img
								style={{width: "20px"}}
								src={qrIcon} alt="image"
								className="cr-deposit-crypto__icon"
								onClick={() => setShowQRCode(!showQRCode)}
							/>
						</div>

						{ showQRCode && <div className='cr-deposit-crypto__qr-code__data'>
							{data ? <QRCode dimensions={size} data={data} /> : null}
						</div> }
					</div>
				</>
			);
		}

		return (
			<div className="cr-deposit-crypto__create">
				<div className="cr-deposit-crypto__create-btn">
					<Button
						style={{
							background: 'var(--main-color)',
							color: 'rgb(var(--rgb-body-profile-background-color))',
							borderRadius: '100px',
							padding: "8px 32px",
							fontWeight: 700,
						}}
						block={true}
						type="button"
						onClick={handleGenerateAddress}
						size="lg"
						variant="primary"
					>
						{buttonLabel ? buttonLabel : 'Generate deposit address'}
					</Button>
				</div>
			</div>
		);
	};

	return (
		<div className={className}>
			<div className={'cr-deposit-crypto'}>{getContent()}</div>
		</div>
	);
};

export { DepositCrypto };
