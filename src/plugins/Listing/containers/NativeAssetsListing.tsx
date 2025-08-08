import React from 'react';
interface NativeAssetsListingProps {
	navigateSubmitAsset: () => void;
}

export const NativeAssetsListing = (props: NativeAssetsListingProps) => {
	return (
		<div>
			<div className="card bg-dark text-white" style={{ margin: 'auto auto auto 10px' }}>
				<div className="card-body">
					<h5 className="card-title">
						<i aria-hidden="true" className="fa fa-certificate mr-2" style={{ color: 'gold' }} />
						<span className="translatable">Native Asset Listing</span>+
						<span className="translatable">Market Making Service</span>
					</h5>
					<span style={{ fontSize: '18px' }}>
						<span className="translatable">Integration Fee</span>: <strong>13,000 DKD</strong> (~ $550)
						<a href="https://www.mecacex.com/trading/fntusdt">FNT/USDT</a>
					</span>
					<br />
					<br />
					<p className="card-text">
						<strong>
							<span className="translatable">Requirements</span>
						</strong>
						<br />
					</p>
					<li>
						<span className="translatable">Asset can be from any codebase</span>
					</li>
					<li>
						<span className="translatable">You must NOT be currently having an ICO.</span>
					</li>
					<li>
						<span className="translatable">
							Asset must NOT be a privacy coin where the sender or receiver cannot be publicly known.
						</span>
					</li>
					<li>
						<span className="translatable">You must have an Active user community</span>
					</li>
					<li>
						<span className="translatable">Details about your asset must be clear to understand</span>
					</li>
					<br />
					<strong>
						<span className="translatable">What You Get</span>
					</strong>
					<br />
					<li>
						<span className="translatable">Up to 2 Markets, Your choice of base pairings</span>
						(BTC, LTC, ETH, BNB, USDC, USDT, or DOGE)
					</li>
					<li>
						<span className="translatable">Included in the 'Highlighted Assets' list for 3 days</span>
					</li>
					<li>
						<span className="translatable">Announcement on Twitter, Telegram, Discord and News Blog</span>
					</li>
					<li>
						<span className="translatable">Free technical support &amp; wallet updates</span>
					</li>
					<li>
						<a href="/marketmaking">
							<span id="48fee6ac9810ede99cb707b8a191f625" className="translatable">
								MecaCEX Professional Market Making
							</span>
						</a>
					</li>
					<li>
						<span className="translatable">
							A notification email about the listing will be sent to all subscribed users
						</span>
					</li>
					<br />
					The market making service is included in the price. We will provide the liquidity in your pairings. If you
					will be bringing your own market making and do not wish to use ours, then let us know after you submit the
					application.
					<p /> <br />
					<div className="text-center">
						<button className="btn btn-primary" onClick={props.navigateSubmitAsset}>
							<span className="text-white translatable">I'm Ready to List My Native Asset</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
