import React from 'react';
import { useIntl } from 'react-intl';

export const Footer = () => {
	const intl = useIntl();
	return (
		<div className="card p-3 mt-3 bg-dark text-white">
			<div className="text-center">
				<br />
				<span className="translatable">{intl.formatMessage({ id: 'page.listing.footer.note.1' })}</span>
				<br />
				<br />
				<span className="translatable">{intl.formatMessage({ id: 'page.listing.footer.note.2' })}</span>
				<br />
				<hr />
				<br />
				<span className="translatable">{intl.formatMessage({ id: 'page.listing.footer.note.3' })}</span>
				:<br />
				<br />
				<a
					href="https://t.me/LeeJong_MecaCEX"
					target="_blank"
					style={{
						fontSize: '16px',
						fontWeight: 500,
						textAlign: 'center',
						borderRadius: '8px',
						padding: '5px',
						background: 'rgb(56, 156, 233)',
						textDecoration: 'none',
						color: 'rgb(255, 255, 255)',
					}}
				>
					<svg
						viewBox="0 0 21 18"
						style={{ width: '27px', height: '27px', margin: '0px 5px', verticalAlign: 'middle' }}
					>
						<g fill="none">
							<path
								fill="#ffffff"
								d="M0.554,7.092 L19.117,0.078 C19.737,-0.156 20.429,0.156 20.663,0.776 C20.745,0.994 20.763,1.23 20.713,1.457 L17.513,16.059 C17.351,16.799 16.62,17.268 15.88,17.105 C15.696,17.065 15.523,16.987 15.37,16.877 L8.997,12.271 C8.614,11.994 8.527,11.458 8.805,11.074 C8.835,11.033 8.869,10.994 8.905,10.958 L15.458,4.661 C15.594,4.53 15.598,4.313 15.467,4.176 C15.354,4.059 15.174,4.037 15.036,4.125 L6.104,9.795 C5.575,10.131 4.922,10.207 4.329,10.002 L0.577,8.704 C0.13,8.55 -0.107,8.061 0.047,7.614 C0.131,7.374 0.316,7.182 0.554,7.092 Z"
							/>
						</g>
					</svg>
					{intl.formatMessage({ id: 'page.listing.footer.note.telegram' })}
				</a>
				<span> vs </span>
				<a
					href="https://discordapp.com/users/1295558988141822006"
					target="_blank"
					style={{
						fontSize: '16px',
						fontWeight: 500,
						textAlign: 'center',
						borderRadius: '8px',
						padding: '5px',
						background: 'rgb(85,98,234)',
						textDecoration: 'none',
						color: 'rgb(255, 255, 255)',
					}}
				>
					<svg
						viewBox="0 0 24 24"
						style={{ width: '27px', height: '27px', margin: '0px 5px', verticalAlign: 'middle' }}
					>
						<g fill="none">
							<path
								fill="#ffffff"
								d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
							/>
						</g>
					</svg>
					{intl.formatMessage({ id: 'page.listing.footer.note.discord' })}
				</a>
				<br />
				<br />
				<span className="translatable">{intl.formatMessage({ id: 'page.listing.footer.note.4' })}</span>
			</div>
		</div>
	);
};
