import React from 'react';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import { DiscordIcon } from 'assets/icons/DiscordIcon';

const ListingSubmitZH: React.FC = () => {
    return (
        <>
            <div className='listing-submit__body'>
                <div className='listing-submit__body__header'>
                    <h4>提交上市申请</h4>
                    <p className='listing-submit__hightline listing-submit__body__header__lablel'>
                        集成费用
                    </p>
                    <p className='listing-submit__body__header__price'>$499 USDT</p>
                </div>
                <div className='listing-submit__content'>
                    <div className='listing-submit__content__header'>
                        <div className='listing-submit__content__title'>流动性要求：</div>
                        <div className='listing-submit__content__description'>
                            您必须为每个现货市场设置一个流动性池，每个池中至少锁定 $400 的总价值。
                        </div>
                    </div>
                    <div className='listing-submit__content__body'>
                        <>
                            <div className='listing-submit__content__sub__title'>要求</div>
                            <ul className='listing-submit__content__sub__description'>
                                <li>您目前不得进行 ICO，也不得计划使用我们的平台进行 ICO。</li>
                                <li>您必须在 Telegram 或 Discord 上拥有活跃的用户社区。</li>
                                <li>
                                    您必须有一个网站，解释您的项目，并且资产的详细信息必须清晰易懂。
                                </li>
                                <li>您不得宣传不存在的产品或做出虚假声明或关联。</li>
                                <li>您必须有一个区块浏览器（不适用于代币）。</li>
                                <li>您必须有一个官方 Twitter 账号。</li>
                                <li>如果您的币种已发布软件，则必须通过安全审查。</li>
                                <li>
                                    如果您的资产是代币，则不得有转让税。买卖税是可以的，只要它们是合理的。上市后更改税收可能会导致下市。
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit__content__sub__title'>您将获得</div>
                            <ul className='listing-submit__content__sub__description'>
                                <li>
                                    最多 2
                                    个市场，您选择的基础配对（BTC、LTC、ETH、BNB、USDC、USDT、DOGE、XPE）。
                                </li>
                                <li>在 Twitter、Telegram、Discord 和新闻博客上公告。</li>
                                <li>在突出显示的资产列表中免费广告 2 天。</li>
                                <li>免费技术支持、信息更新和钱包更新。</li>
                                <li>使用您提供的流动性进行基本的自动市场做市（AMM）。</li>
{/*                                 <li>
                                    您的数据将发布到我们报告的所有聚合网站。上市后可能需要向他们发送通知，因为他们并不总是自动关联新信息。我们发送数据的聚合器：CoinGecko、CoinMarketCap、Cryptorank、CoinPaprika、Blockspot.io、Coincodex、LiveCoinWatch、CoinMarketLeague。
                                </li> */}
                            </ul>
                        </>
                        <>
                            <div className='listing-submit__content__sub__title'>集成时间</div>
                            <ul className='listing-submit__content__sub__description'>
                                <li>代币：2 - 4 天</li>
                                <li>原生资产：7 - 14 天</li>
                                <li>新发布的软件可能需要更长时间进行安全审查</li>
                                <li>如果需要编程将您的资产连接到我们的系统，可能需要额外时间</li>
                            </ul>
                        </>
                    </div>
                </div>
            </div>
            <div className='listing-submit__footer'>
                <h4 className='listing-submit__footer__title'>
                    如果您有任何问题或准备好列出您的资产，请联系我们的官方上市经理：
                </h4>
                <div className='listing-submit__card'>
                    <div className='listing-submit__card__content'>
                        <img
                            src={AvatarSVG}
                            alt=''
                            className='listing-submit__card__content__avatar'
                        />
                        <div className='listing-submit__card-content__details'>
                            <div className='listing-submit__card__content__name'>Lee Tae Jong (태종)</div>
                            <div className='listing-submit__card__content__role'>
                                开发者 / 新上市
                            </div>
                        </div>
                    </div>
                    <div className='listing-submit__buttons'>
                        <a
                            href='https://discordapp.com/users/1295558988141822006'
                            target='_blank'
                            className='listing-submit__button'
                        >
                            <DiscordIcon />
                            Discord
                        </a>
                        <a
                            href='https://t.me/LeeJong_MecaCEX'
                            target='_blank'
                            className='listing-submit__button'
                        >
                            <img src={TelegramSVG} alt='' />
                            Telegram
                        </a>
                    </div>
                </div>
                <div className='listing-submit__info'>
                    <div className='listing-submit__content__description'>
                        如果您的项目不符合要求，请不要提交申请。批准不保证。如果被拒绝，将退款。
                    </div>
                    <div className='listing-submit__content__description'>
                        MecaCEX
                        仅提供交易平台，不保证您的资产交易情况。吸引交易者完全取决于您和您的项目。
                    </div>
                    <div className='listing-submit__content__description'>
                        * 我们保留随时更改价格的权利。但是，我们不会更改已付款用户的价格。
                    </div>
                    <div className='listing-submit__content__description'>
                        <strong>下市政策： </strong>
                        我们保留随时因任何原因下市任何资产或市场的权利。然而，下市的主要原因包括：网站不再工作，浏览器不再工作，团队已放弃项目，或区块链不再生成新块或有多个分叉。我们没有最低交易量要求。然而，如果您的资产在很长一段时间内产生的交易量非常少或为零，并且有多个市场，我们可能会关闭表现最差的市场。
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListingSubmitZH;
