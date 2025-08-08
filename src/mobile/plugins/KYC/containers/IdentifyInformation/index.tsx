import { DatePicker, Select, Space } from 'antd';
import { upperFirstCase } from 'helpers/upperFirstCase';
import { useTranslate } from 'hooks/useTranslate';
import moment from 'moment';
import { typeFCInputChange } from 'plugins/KYC';
import React, { useEffect, useState } from 'react';
import { KeyLanguage } from 'translations';
import { nationalities } from 'translations/nationalities';
interface IdentifyInformationProps {
    inputChange: typeFCInputChange;
    dateOfBirth: string;
    nationality: string;
    fullName: string;
}
const { Option } = Select;

export const MobileIdentifyInformation = (props: IdentifyInformationProps) => {
    const translate = useTranslate();
    const { inputChange, fullName, dateOfBirth, nationality } = props;
    const [firstName, lastName] = fullName.split(' ');
    const [name, setName] = useState({ firstName, lastName });
    const handleNameChange = (key: string, value: string) => {
        setName(prev => ({ ...prev, [key]: value }));
    };
    useEffect(() => {
        inputChange('fullname', name.firstName + ' ' + name.lastName);
    }, [name]);

    const renderSelectCountry = (): React.ReactNode => {
		const options = (
			<Option disabled key={'none'} value={'none'}>
				{translate( 'kyc.screen.IdentifyInformation.nationally.choose' )}
			</Option>
		);

		const countries = nationalities?.map(name => {
			const nationality = translate( name as KeyLanguage );
			return (
				<Option key={nationality} value={nationality}>
					{nationality}
				</Option>
			);
		});

		return [options, ...countries];
	};

    return (
        <div className='mobile-identify__information'>
            <div className='mobile-identify__information__form'>
                <h2 className='mb-5'>
                {translate( 'kyc.screen.AddressInformation.heading' )}
                </h2>
                <h4> {translate( 'kyc.screen.IdentifyInformation.title' )} </h4>
                <div className='form-group'>
                    <label htmlFor='name'>
                        {translate( 'kyc.screen.IdentifyInformation.nationally.heading' )} 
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
                                  {translate( 'kyc.screen.IdentifyInformation.firstName' )} 
                            </label>
                            <input
                                type='text'
                                className='form-control'
                                name='firstName'
                                onChange={e =>
                                    handleNameChange('firstName', upperFirstCase(e.target.value))
                                }
                                value={name.firstName}
                                placeholder='Enter first name'
                            />
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='form-group'>
                            <label htmlFor='name'>
                                 {translate( 'kyc.screen.IdentifyInformation.lastName' )} 
                            </label>
                            <input
                                type='text'
                                className='form-control'
                                name='lastName'
                                onChange={e =>
                                    handleNameChange('lastName', upperFirstCase(e.target.value))
                                }
                                value={name.lastName}
                                placeholder='Enter last name'
                            />
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='form-group'>
                            <label htmlFor='name'>
                            {translate( 'kyc.screen.IdentifyInformation.dateOfBirth' )} 
                            </label>

                            <div className='dateOfBirth'>
                                <DatePicker
                                    value={dateOfBirth ? moment(dateOfBirth, 'YYYY-MM-DD') : null}
                                    onChange={(_, dateString) => {
                                        inputChange('date_of_birth', dateString);
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
