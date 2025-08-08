import assets, { logoTextImage } from 'assets';
import React from 'react';
import { IoMdArrowForward } from 'react-icons/io';
import { useHistory } from 'react-router';

const NewHeaders = () => {
	const history = useHistory();

	const navbarLeft = [
		{
			name: 'Markets',
			link: '',
		},
		{
			name: 'Trade',
			children: [{ name: 'spot trade' }],
		},
		{
			name: 'Trade',
			children: [{ name: 'spot trade' }],
		},
	];

	return (
		<div className="header-desktop justify-content-between">
			<div className="d-flex align-items-center">
				<img src={logoTextImage} alt="logo" className="header-logo" onClick={() => history.push('/')}></img>
				<div className="navbar d-flex">
					{navbarLeft.map(item => (
						<div className="nav-item ml-5">
							{item.name}
							{item.children && item.children?.length > 0 && <IoMdArrowForward className="dropdown-icon" />}
						</div>
					))}
				</div>
			</div>

			<div className="header-right align-items-center">
				<div className="navbar d-flex">
					{navbarLeft.map(item => (
						<div className="nav-item">
							{item.name}
							<IoMdArrowForward className="dropdown-icon" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default NewHeaders;
