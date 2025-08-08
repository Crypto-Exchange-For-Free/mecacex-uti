import {
	createListingAssetSubmition,
	ListingPack,
	selectCurrentLanguage,
	selectListingPacksData,
	selectListingPacksLoading,
} from 'modules';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import _set from 'lodash/set';
import { useHistory, useParams } from 'react-router';
import { getListingPacks } from 'modules/plugins/listing/actions/packs';
import { LoadingGif } from 'components/LoadingGif';
import { useIntl } from 'react-intl';

export interface TokenAsset {
	packId: string;
	name: string;
	contact: string;
	telegram_id: string;
	token_name: string;
	token_ticker: string;
	token_type: string;
	token_address: string;
	website: string;
	explorer_address: string;
	logo_url: string;
	coin_gekko_url?: string;
	coin_marketcap_url?: string;
	twitter_url?: string;
	telegram_group?: string;
	discord_channel?: string;
	bitcointalk_post?: string;
	github_url?: string;
	api_endpoint?: string;
	other_listed?: string;
	selected_markets: number[];
	asset_description?: string;
}

// key, label, required
const englishInputs: [keyof TokenAsset, string, boolean][] = [
	['name', 'Your Name', true],
	['contact', 'Your Contact', true],
	['telegram_id', 'Your Telegram ID', false],
	['token_name', 'Token Name', true],
	['token_ticker', 'Token Ticker', true],
	['token_type', 'Coin type / Token type', true],
	['token_address', 'Token Contract Address', true],
	['website', 'Website Address', false],
	['explorer_address', 'Explorer Address', false],
	['logo_url', 'Logo URL (png format)', true],
	['coin_gekko_url', 'CoinGecko URL (Optional)', false],
	['coin_marketcap_url', 'CoinMarketCap URL (Optional)', false],
	['twitter_url', 'Twitter URL (Optional)', false],
	['telegram_group', 'Telegram Group (Optional)', false],
	['discord_channel', 'Discord Channel (Optional)', false],
	['bitcointalk_post', 'BitcoinTalk Post (Optional)', false],
	['github_url', 'GitHub URL (Optional)', false],
	[
		'api_endpoint',
		'Do you have an api endpoint for circulation? (Optional) Provide URL here. Must return a number only, not a string.',
		false,
	],
	['other_listed', 'Are you listed elsewhere? Where?', false],
	['selected_markets', 'What Markets would you like?', true],
	['asset_description', 'About Your Token. Three paragraphs describing your asset.', false],
];

const koreanInputs: [keyof TokenAsset, string, boolean][] = [
	['name', 'Your Name', true],
	['contact', 'Your Email address', true],
	['telegram_id', 'Your Telegram ID', false],
	['token_name', 'Token Name', true],
	['token_ticker', 'Token Ticker', true],
	['token_type', 'Coin type / Token type', true],
	['token_address', 'Token Contract Address', true],
	['website', 'Website Address', false],
	['explorer_address', 'Explorer Address', false],
	['logo_url', 'Logo URL (png format)', true],
	['coin_gekko_url', 'CoinGecko URL (Optional)', false],
	['coin_marketcap_url', 'CoinMarketCap URL (Optional)', false],
	['twitter_url', 'Twitter URL (Optional)', false],
	['telegram_group', 'Telegram Group (Optional)', false],
	['discord_channel', 'Discord Channel (Optional)', false],
	['bitcointalk_post', 'BitcoinTalk Post (Optional)', false],
	['github_url', 'GitHub URL (Optional)', false],
	[
		'api_endpoint',
		'Do you have an api endpoint for circulation? (Optional) Provide URL here. Must return a number only, not a string.',
		false,
	],
	['other_listed', 'Are you listed elsewhere? Where?', false],
	['selected_markets', 'What Markets would you like?', true],
	['asset_description', 'About Your Token. Three paragraphs describing your asset.', false],
];

const zhInputs: [keyof TokenAsset, string, boolean][] = [
	['name', 'Your Name', true],
	['contact', 'Your Email address', true],
	['telegram_id', 'Your Telegram ID', false],
	['token_name', 'Token Name', true],
	['token_ticker', 'Token Ticker', true],
	['token_type', 'Coin type / Token type', true],
	['token_address', 'Token Contract Address', true],
	['website', 'Website Address', false],
	['explorer_address', 'Explorer Address', false],
	['logo_url', 'Logo URL (png format)', true],
	['coin_gekko_url', 'CoinGecko URL (Optional)', false],
	['coin_marketcap_url', 'CoinMarketCap URL (Optional)', false],
	['twitter_url', 'Twitter URL (Optional)', false],
	['telegram_group', 'Telegram Group (Optional)', false],
	['discord_channel', 'Discord Channel (Optional)', false],
	['bitcointalk_post', 'BitcoinTalk Post (Optional)', false],
	['github_url', 'GitHub URL (Optional)', false],
	[
		'api_endpoint',
		'Do you have an api endpoint for circulation? (Optional) Provide URL here. Must return a number only, not a string.',
		false,
	],
	['other_listed', 'Are you listed elsewhere? Where?', false],
	['selected_markets', 'What Markets would you like?', true],
	['asset_description', 'About Your Token. Three paragraphs describing your asset.', false],
];

const inputs = {
	en: englishInputs,
	ko: koreanInputs,
	zh: zhInputs,
};

const emptyAsset = {
	packId: '',
	name: '',
	contact: '',
	telegram_id: '',
	token_name: '',
	token_ticker: '',
	token_type: '',
	token_address: '',
	website: '',
	explorer_address: '',
	logo_url: '',
	coin_gekko_url: '',
	coin_marketcap_url: '',
	twitter_url: '',
	telegram_group: '',
	discord_channel: '',
	bitcointalk_post: '',
	github_url: '',
	api_endpoint: '',
	other_listed: '',
	selected_markets: [],
	asset_description: '',
};

export const SubmitAssetsScreen = () => {
	//translate
	const intl = useIntl();
	const history = useHistory();
	const dispatch = useDispatch();
	const { packId } = useParams<{ packId: string }>();
	const packs: ListingPack[] = useSelector(selectListingPacksData);
	const isPacksLoading: boolean = useSelector(selectListingPacksLoading);
	const currentLanguage = useSelector(selectCurrentLanguage);
	const selectedPack = useMemo(() => {
		return packs.find(pack => pack.id === packId);
	}, [packs, packId]);

	useEffect(() => {
		if (!packs.length) dispatch(getListingPacks({ language: currentLanguage }));
	}, []);

	const [asset, setAsset] = useState<TokenAsset>(emptyAsset);

	const handleSubmit = useCallback(() => {
		dispatch(createListingAssetSubmition({ ...asset, packId: packId }));
		setAsset(emptyAsset);
		history.push(`/listing/complete/${packId}`);
	}, [asset]);

	const getInputPlaceHolder = useCallback((id: keyof TokenAsset): string => {
		switch (id) {
			case 'token_ticker':
				return 'Ex: SHIP, USDT...';
			case 'contact':
				return `Ex: Telegram: @mecacex, Discord: Kim | mecacex.com#1266`;
			case 'logo_url':
				return `Ex: https://s2.coinmarketcap.com/static/img/coins/128x128/1027.png`;
			case 'website':
			case 'explorer_address':
				return 'https://';
			default:
				return '';
		}
	}, []);

	const getInputType = useCallback((id: keyof TokenAsset): string => {
		return 'text';
	}, []);

	const setAssetValue = useCallback(
		(path: keyof TokenAsset, newValue: string) => {
			_set(asset, path, newValue);
			setAsset({ ...asset });
		},
		[asset],
	);

	const handleSelectMarketCheckbox = (marketIndex: number, isChecked: boolean) => {
		let markets = asset.selected_markets;

		if (!isChecked) {
			markets = markets.filter(market => market !== marketIndex);
		} else {
			markets = asset.selected_markets.concat(marketIndex);
		}

		_set(asset, 'selected_markets', markets);
		setAsset({ ...asset });
	};

	const formInput = useCallback(
		(id: keyof TokenAsset) => {
			const input = inputs[currentLanguage]?.find(input => input[0] === id);
			const label = input[1];
			const required = input[2];
			let placeHolder: string = getInputPlaceHolder(id);
			let type: string = getInputType(id);

			if (id === 'selected_markets') {
				return (
					<div className="form-group">
						<label className="text-white" htmlFor={id}>
							{required ? (
								<strong className={required && 'text-danger'}>
									{label} {`Select up to: ${selectedPack?.max_select_markets}`}
									<span>{required && ' (*)'}</span>
								</strong>
							) : (
								<span>{label}</span>
							)}
						</label>
						<div className="row row-cols-3">
							{selectedPack?.markets?.map((market, index) => (
								<div className="col">
									<div className="input-group mb-3">
										<div className="input-group-prepend">
											<div className="input-group-text">
												<input
													disabled={
														asset.selected_markets.length >= selectedPack?.max_select_markets &&
														!asset.selected_markets.includes(index)
													}
													onChange={e => handleSelectMarketCheckbox(index, e.target.checked)}
													type="checkbox"
													aria-label={market}
												/>
											</div>
										</div>
										<input
											disabled={true}
											type="text"
											className="form-control"
											aria-label={market}
											value={market}
										/>
									</div>
								</div>
							))}
						</div>
					</div>
				);
			}

			if (id === 'token_type') {
				return (
					<div className="form-group">
						<label className="text-white" htmlFor={id}>
							{required ? (
								<strong className={required && 'text-danger'}>
									{label}
									{required && ' (*)'}
								</strong>
							) : (
								<span>{label}</span>
							)}
						</label>
						<select
							className="custom-select bg-secondary text-white border border-dark"
							value={asset.token_type}
							onChange={e => setAssetValue('token_type', e.target.value)}
						>
							<option disabled value="">
								Select a coin type
							</option>
							{selectedPack?.coin_types?.map(type => (
								<option value={type}>{type}</option>
							))}
						</select>
					</div>
				);
			}

			return (
				<div className="form-group">
					<label className="text-white" htmlFor={id}>
						{required ? (
							<strong className={required && 'text-danger font-weight-bold'}>
								{label}
								{required && ' (*)'}
							</strong>
						) : (
							<span>{label}</span>
						)}
					</label>
					<input
						className="form-control bg-dark text-white border border-dark"
						id={id}
						type={type}
						placeholder={placeHolder}
						onChange={e => setAssetValue(id, e.target.value)}
						required={required}
					/>
				</div>
			);
		},
		[selectedPack],
	);

	if (isPacksLoading) {
		return (
			<div className="vh-100 d-flex align-items-center justify-content-center">
				<LoadingGif />
			</div>
		);
	}

	return (
		<div className="pg-submit-listing-screen" style={{ padding: '2rem 10%', background: 'var(--body-background-color)' }}>
			<h1 className="text-white">{intl.formatMessage({ id: 'page.listing.submit.header' })}</h1>
			<div className="row mt-3">
				<div className="col-sm">
					<h3>Contact Information</h3>
					{formInput('name')}
					{formInput('contact')}
				</div>
				<div className="col-sm">
					<h3>Project Information</h3>
					{formInput('token_name')}
					{formInput('token_ticker')}
					{formInput('token_type')}
					{selectedPack?.type === 'token' && formInput('token_address')}
					{formInput('explorer_address')}
					{formInput('logo_url')}
					{formInput('selected_markets')}
					{formInput('other_listed')}
				</div>
				<div className="col-sm">
					<h3>Social Information</h3>
					{formInput('website')}
					{formInput('coin_gekko_url')}
					{formInput('coin_marketcap_url')}
					{formInput('twitter_url')}
					{formInput('telegram_group')}
					{formInput('discord_channel')}
					{formInput('bitcointalk_post')}
					{formInput('github_url')}
				</div>
			</div>
			<div className="card bg-dark text-white">
				<div className="card-header">{intl.formatMessage({ id: 'page.listing.submit.integration.cost' })}</div>
				<div className="card-body">
					<p className="card-title">{selectedPack?.fee ?? ''}</p>
				</div>
			</div>
			<div className="mt-3">
				<button type="button" className="btn btn-primary w-100 btn-lg" onClick={handleSubmit}>
					Submit Listing Request
				</button>
			</div>
		</div>
	);
};
