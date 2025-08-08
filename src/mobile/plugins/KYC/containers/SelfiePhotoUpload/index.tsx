import React from 'react';
import _toString from 'lodash/toString';
import { useIntl } from 'react-intl';

import check from './Assets/check.svg';
import close from './Assets/close.svg';
import user from './Assets/user_photo_example.svg';
import camera from './Assets/camera.svg';
import { Image } from 'antd';
import { typeStateChange } from '../../screens';
import { useTranslate } from 'hooks/useTranslate';

interface IdentifyGovernmentPhotoProps {
	inputChange: typeStateChange;
	fileSelfieName?: string;
}

export const MobileSelfiePhotoUpload = (props: IdentifyGovernmentPhotoProps) => {
	const { inputChange, fileSelfieName } = props;
	const translate = useTranslate();
	const handelInputFile = async e => {
		const file = e.target.files[0];
		inputChange("fileSelfieName", file.name);
		const base64 = await toBase64(file);

		inputChange('user_photo', String(base64));
	};

	const toBase64 = (file: File) => {
		try {
			return new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.readAsDataURL(file);
				reader.onload = () => resolve(_toString(reader.result));
				reader.onerror = error => reject(error);
			});
		} catch (error) {
			return '';
		}
	};

	return (
		<div className="mobile-selfie-photo-upload">
			<div className="mobile-selfie-photo-upload__heading">
				<h2 className="mb-5">{ translate( 'kyc.screen.IdentifyGovernmentPhoto.heading' ) }</h2>
				<h4>  {translate( 'kyc.screen.IdentifyGovernmentPhoto.title' )} </h4>
			</div>
			<div className="mobile-selfie-photo-upload__user">
				<div className="row">
					<div className="col-12 text-center ">
						<div className="mobile-selfie-photo-upload__user__photo-doc">
							<Image width={"15vh"} src={user} alt="selfie"  />
							
						</div>
					</div>
					<div className="col-12">
						<div className="mobile-selfie-photo-upload__card-require">
							<div className="mobile-selfie-photo-upload__card-require-item">
								<img src={check} alt="check" />
								<div> {translate( 'kyc.screen.IdentifyGovernmentPhoto.require.item.1' )} </div>
							</div>
							<div className="mobile-identify-photo-upload__card-require-item">
								<img src={check} alt="check" />
								<div> {translate( 'kyc.screen.IdentifyGovernmentPhoto.require.item.2' )} </div>
							</div>
							<div className="mobile-identify-photo-upload__card-require-item">
								<img src={close} alt="close" />
								<div> {translate( 'kyc.screen.IdentifyGovernmentPhoto.require.item.3' )}  </div>
							</div>
							<div className="mobile-identify-photo-upload__card-require-item">
								<img src={close} alt="close" />
								<div> {translate( 'kyc.screen.IdentifyGovernmentPhoto.require.item.4' )} </div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="mobile-selfie-photo-upload__photo">
				<div className="mobile-identify-photo-upload__photo-upload">
					{fileSelfieName && (
						<p >{fileSelfieName}</p>
					)}
					<div>
						<input type="file" className="form-control" id="file" name="photoGovernment" onChange={handelInputFile} />
						<label htmlFor="file">
							<img src={camera} alt="camera" />
							{fileSelfieName ? null : (
								<span>{translate( 'kyc.screen.IdentifyGovernmentPhoto.choose.photo' )}</span>
							)}
						</label>
					</div>
				</div>
			</div>
		</div>
	);
};
