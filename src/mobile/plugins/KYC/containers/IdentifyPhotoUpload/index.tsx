import React, { useState } from 'react';
import _toString from 'lodash/toString';
import card_good from './Assets/card_good.svg';
import card_bad1 from './Assets/card_bad1.svg';
import card_bad2 from './Assets/card_bad2.svg';
import card_bad3 from './Assets/card_bad3.svg';
import camera from './Assets/camera.svg';
import check from './Assets/check.svg';
import close from './Assets/close.svg';
import { typeStateChange } from '../../screens';
import { useTranslate } from 'hooks/useTranslate';

interface IdentifyGovernmentProps {
	inputChange: typeStateChange;
	photoDocument: string;
	fileIdentityName?: string;
}

export const MobileIdentifyPhotoUpload = (props: IdentifyGovernmentProps) => {
	const { inputChange, photoDocument, fileIdentityName } = props;
	const translate = useTranslate();
	const handelInputfile = e => {
		const file = e.target.files[0];
		inputChange("fileIdentityName", file.name)
		toBase64(file).then((file: string) => {
			inputChange('photo_document', file);
		});
	};

	const toBase64 = (file: File): Promise<string> =>
		new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(_toString(reader.result));
			reader.onerror = error => reject(error);
		});

	return (
		<div className="mobile-identify-photo-upload">
			<div className="mobile-identify-photo-upload__form">
				<h2 className="mb-5"> {translate( 'kyc.screen.IdentifyGovernment.heading' )} </h2>
				<h4 className="mb-4"> {translate(  'kyc.screen.VerificationConfirm.photo.notice' )}</h4>
			</div>
			<div className="mobile-identify-photo-upload__card">
				<div className="d-flex mobile-identify-photo-upload__card___container">
					<div>
						<img src={card_good} alt="card" />
					</div>
					<div>
						<img src={card_bad1} alt="card" />
					</div>
					<div>
						<img src={card_bad2} alt="card" />
					</div>
					<div>
						<img src={card_bad3} alt="card" />
					</div>
				</div>
			</div>
			<div className="mobile-identify-photo-upload__card-require">
				<div className="mobile-identify-photo-upload__card-require-item">
					<img src={check} alt="check" />
					<div>   {translate(  'kyc.screen.IdentifyGovernment.require.item.1' )} </div>
				</div>
				<div className="mobile-identify-photo-upload__card-require-item">
					<img src={check} alt="check" />
					<div> {translate(  'kyc.screen.IdentifyGovernment.require.item.2' )} </div>
				</div>
				<div className="mobile-identify-photo-upload__card-require-item">
					<img src={check} alt="check" />
					<div>{translate(  'kyc.screen.IdentifyGovernment.require.item.3' )}</div>
				</div>
				<div className="mobile-identify-photo-upload__card-require-item">
					<img src={check} alt="check" />
					<div> {translate(  'kyc.screen.IdentifyGovernment.require.item.4' )}  </div>
				</div>
				<div className="mobile-identify-photo-upload__card-require-item">
					<img src={close} alt="close"  />
					<div>  {translate(  'kyc.screen.IdentifyGovernment.require.item.5'  )}  </div>
				</div>
				<div className="mobile-identify-photo-upload__card-require-item">
					<img src={close} alt="close"  />
					<div> {translate(  'kyc.screen.IdentifyGovernment.require.item.6'  )}  </div>
				</div>
			</div>
			<div className="mobile-identify-photo-upload__photo">
				<div className="mobile-identify-photo-upload__photo-upload">
					{fileIdentityName  && (
						<p>{fileIdentityName}</p>
					)}
					<div>
						<input type="file" className="form-control" id="file" name="photoGovernment" onChange={handelInputfile} />
						<label htmlFor="file">
							<img src={camera} alt="camera" />
							{photoDocument ? null : (
								<span>  {translate(  'kyc.screen.IdentifyGovernment.choose.photo' )} </span>
							)}
						</label>
					</div>
				</div>
			</div>
		</div>
	);
};
