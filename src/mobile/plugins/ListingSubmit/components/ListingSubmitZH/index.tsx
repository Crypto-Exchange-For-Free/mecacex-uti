import React from 'react';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import { DiscordIcon } from 'assets/icons/DiscordIcon';

const ListingSubmitMobileZH: React.FC = () => {
    return (
        <>
            <div className='listing-submit-mobile__body'>
                <div className='listing-submit-mobile__body__header'>
                    <h4>MecaCEX资产上市</h4>
                    <p className='listing-submit-mobile__hightline listing-submit-mobile__body__header__lablel'>
                        综合费用:
                    </p>
                    <p className='listing-submit-mobile__body__header__price'>$499 USDT</p>
                </div>
                <div className='listing-submit-mobile__content'>
                    <div className='listing-submit-mobile__content__header'>
                        <div className='listing-submit-mobile__content__title'>流动性要求:</div>
                        <div className='listing-submit-mobile__content__description'>
                            每个现货市场必须设置一个总价值至少为 $400 的流动性池。
                        </div>
                    </div>
                    <div className='listing-submit-mobile__content__body'>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>要求</div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>
                                    目前不得进行 ICO 或计划在我们的平台上进行 ICO。
                                </li>
                                <li>
                                    必须在 Telegram 或 Discord 上有活跃的用户社区。
                                </li>
                                <li>
                                    必须有一个描述项目的网站，并且资产的详细信息必须清晰。
                                </li>
                                <li>
                                    不得宣传不存在的产品或作出虚假陈述或关联。
                                </li>
                                <li>必须有区块浏览器（对于代币不适用）。</li>
                                <li>必须有官方 Twitter 账号。</li>
                                <li>
                                    如果有发行的代币软件，必须通过安全审查。
                                </li>
                                <li>
                                    如果资产是代币，则不得有转账税。买入和卖出税在合理范围内是允许的。上市后税收变化可能会导致下架。
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>提供的福利</div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>
                                    最多 2 个市场，基本配对选择（BTC、LTC、ETH、BNB、USDC、USDT、DOGE、XPE）。
                                </li>
                                <li>在 Twitter、Telegram、Discord 和新闻博客上公告。</li>
                                <li>
                                    在突出的资产列表中享受 2 天的免费广告。
                                </li>
                                <li>
                                    提供免费的技术支持、信息更新和钱包更新。
                                </li>
                                <li>
                                    使用提供的流动性进行基本自动做市（AMM）。
                                </li>
                                <li>
                                    所有报告的聚合器网站上都会发布数据。上市后可能需要发送通知。聚合器包括：CoinGecko、CoinMarketCap、Cryptorank、CoinPaprika、Blockspot.io、Coincodex、LiveCoinWatch、CoinMarketLeague。
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>
                                整合时间
                            </div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>代币：2 - 4 天</li>
                                <li>原生资产：7 - 14 天</li>
                                <li>新发行的软件可能需要更多时间进行安全审查。</li>
                                <li>
                                    如果需要编程将资产连接到系统，则可能需要额外时间。
                                </li>
                            </ul>
                        </>
                    </div>
                </div>
            </div>
            <div className='listing-submit-mobile__footer'>
                <h4 className='listing-submit-mobile__footer__title'>
                    如果您有任何问题或准备好上市资产，请联系官方上市经理：
                </h4>
                <div className='listing-submit-mobile__card'>
                    <div className='listing-submit-mobile__card__content'>
                        <img
                            src={AvatarSVG}
                            alt=''
                            className='listing-submit-mobile__card__content__avatar'
                        />
                        <div className='listing-submit-mobile__card-content__details'>
                            <div className='listing-submit-mobile__card__content__name'>Lee Tae Jong (태종)</div>
                            <div className='listing-submit-mobile__card__content__role'>
                                开发者 / 新上市
                            </div>
                        </div>
                    </div>
                    <div className='listing-submit-mobile__buttons'>
                        <a
                            href='https://discordapp.com/users/1295558988141822006'
                            target='_blank'
                            className='listing-submit-mobile__button'
                        >
                            <DiscordIcon />
                            Discord
                        </a>
                        <a
                            href='https://t.me/LeeJong_MecaCEX'
                            target='_blank'
                            className='listing-submit-mobile__button'
                        >
                            <img src={TelegramSVG} alt='' />
                            Telegram
                        </a>
                    </div>
                </div>
                <div className='listing-submit-mobile__info'>
                    <div className='listing-submit-mobile__content__description'>
                        如果项目不符合要求，请不要提交申请。批准不保证。拒绝的情况下会退款。
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        MecaCEX 仅提供交易平台，不保证资产的交易表现。吸引交易者到资产上完全依赖您和您的项目。
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        * 价格随时可能变动，但已支付的客户不受影响。
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        <strong>下架政策: </strong>
                        我们保留随时以任何理由下架资产或市场的权利。但下架的主要原因包括：网站不再可用、区块浏览器不再可用、团队放弃项目或区块链不再生成新块或存在多个分叉。没有最低交易量要求。但是，如果资产在很长时间内交易量非常少或没有交易量，且有多个市场，则最不活跃的市场很可能会被关闭。
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListingSubmitMobileZH;
