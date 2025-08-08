import { DatePicker, Select, Space } from 'antd';
import { useTranslate } from 'hooks/useTranslate';
import moment from 'moment';
import { typeFCInputChange } from 'plugins/KYC/containers';
import React from 'react';
import { useIntl } from 'react-intl';
import { nationalities } from 'translations/nationalities';
const { Option } = Select;

interface IdentifyInformationProps {
    inputChange: typeFCInputChange;
    dateOfBirth: string;
    nationality: string;
    fullName: string;
}

const MIN_DATE = '1900-01-01';
const MAX_DATE = '2010-01-01';
export const IdentifyInformation = (props: IdentifyInformationProps) => {
    const { inputChange, fullName, dateOfBirth, nationality } = props;
    // const dateFormat = 'YYYY/MM/DD';
    const intl = useIntl();
    const translate = useTranslate();

    const renderSelectCountry = (): React.ReactNode => {
		const options = (
			<Option disabled key={'none'} value={'none'}>
				{intl.formatMessage({ id: 'kyc.screen.IdentifyInformation.nationally.choose' })}
			</Option>
		);

		const countries = nationalities?.map(name => {
			const nationality = intl.formatMessage({ id: name });
			return (
				<Option key={nationality} value={nationality}>
					{nationality}
				</Option>
			);
		});

		return [options, ...countries];
	};
    return (
        <div className='identify__information'>
            <div className='identify__information__form'>
                <h2 className='mb-5'>
                    {translate('kyc.screen.IdentifyInformation.heading')}
                </h2>
                <p>{intl.formatMessage({ id: 'kyc.screen.IdentifyInformation.title' })}</p>
                <div className='form-group'>
                    <label htmlFor='name'>
                        {translate('kyc.screen.IdentifyInformation.nationally.heading')}
                    </label>
                    <div className='form-group__selected'>
                        <Select
							showSearch
							filterOption={(input, option) =>
								option?.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
							}
                            className='form-group__selected__country'
                            onChange={value => inputChange('nationality', value)}
                            value={nationality || 'none'}
                        >
                            {renderSelectCountry()}
                        </Select>
                    </div>
                </div>
                <div className='row'>
                    <div className='col-md-6'>
                        <div className='form-group'>
                            <label htmlFor='name'>
                                {translate('kyc.screen.IdentifyInformation.fullName')}
                            </label>
                            <input
                                type='text'
                                className='form-control  kyc-fullname-input '
                                name='fullname'
                                onBlur={e => {
                                    inputChange(
                                        'fullname',
                                        e.target.value
                                            .trim()
                                            .split(' ')
                                            .map(
                                                item =>
                                                    item.trim().charAt(0).toUpperCase() +
                                                    item.slice(1),
                                            )
                                            .join(' '),
                                    );
                                }}
                                onChange={e => inputChange('fullname', e.target.value)}
                                value={fullName}
                                maxLength={50}
                                placeholder={translate('kyc.screen.IdentifyInformation.enterName')}
                            />
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='form-group'>
                            <label htmlFor='name'>
                                {translate('kyc.screen.IdentifyInformation.dateOfBirth')}
                            </label>
                            <div className='dateOfBirth'>
                                <DatePicker
                                    value={dateOfBirth ? moment(dateOfBirth, 'YYYY-MM-DD') : null}
                                    onChange={(_, dateString) => {
                                        inputChange('date_of_birth', dateString);
                                    }}
                                    placeholder={translate('kyc.screen.IdentifyInformation.selectDate')}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
