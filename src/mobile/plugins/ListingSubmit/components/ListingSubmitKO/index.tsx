import React from 'react';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import { DiscordIcon } from 'assets/icons/DiscordIcon';

const ListingSubmitMobileKO: React.FC = () => {
    return (
        <>
            <div className='listing-submit-mobile__body'>
                <div className='listing-submit-mobile__body__header'>
                    <h4>MecaCEX 자산 상장</h4>
                    <p className='listing-submit-mobile__hightline listing-submit-mobile__body__header__label'>
                        통합 비용:
                    </p>
                    <p className='listing-submit-mobile__body__header__price'>$499 USDT</p>
                </div>
                <div className='listing-submit-mobile__content'>
                    <div className='listing-submit-mobile__content__header'>
                        <div className='listing-submit-mobile__content__title'>유동성 요구 사항:</div>
                        <div className='listing-submit-mobile__content__description'>
                            각 현물 시장은 최소 $400의 유동성 풀을 요구합니다.
                        </div>
                    </div>
                    <div className='listing-submit-mobile__content__body'>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>요구 사항</div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>
                                    현재 우리 플랫폼을 통해 ICO를 진행하거나 계획 중이 아니어야 합니다.
                                </li>
                                <li>
                                    Telegram 또는 Discord에서 활성 커뮤니티를 유지해야 합니다.
                                </li>
                                <li>
                                    프로젝트와 자산을 설명하는 명확하고 정보가 풍부한 웹사이트가 필요합니다.
                                </li>
                                <li>
                                    허위 광고나 존재하지 않는 제품과의 연관은 없어야 합니다.
                                </li>
                                <li>블록 탐색기가 필요합니다(토큰에는 해당되지 않음).</li>
                                <li>공식 Twitter 계정이 필수입니다.</li>
                                <li>
                                    모든 출시된 소프트웨어는 보안 검토를 통과해야 합니다.
                                </li>
                                <li>
                                    토큰의 경우 전송세가 없어야 합니다. 매매세는 합리적이라면 허용됩니다. 상장 후 세금 변경은 상장 취소로 이어질 수 있습니다.
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>혜택</div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>
                                    기본 거래쌍(BTC, LTC, ETH, BNB, USDC, USDT, DOGE, MECA) 중에서 선택하여 최대 2개 시장을 선택할 수 있습니다.
                                </li>
                                <li>Twitter, Telegram, Discord 및 우리의 뉴스 블로그에 공지사항을 발표합니다.</li>
                                <li>
                                    하이라이트 자산 목록에서 2일간의 무료 광고 공간을 제공합니다.
                                </li>
                                <li>
                                    무료 기술 지원, 지갑 및 정보 업데이트가 제공됩니다.
                                </li>
                                <li>
                                    제공된 유동성을 사용하여 귀하의 시장에서 유동성을 지원하는 기본 자동 시장 조성(AMM)을 제공합니다.
                                </li>
                                <li>
                                    귀하의 데이터는 CoinGecko, CoinMarketCap, Cryptorank 등 여러 집계 웹사이트와 공유됩니다. 자동으로 연결되지 않은 경우 상장 사실을 통보해야 할 수 있습니다.
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>
                                통합 일정
                            </div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>토큰: 2~4일</li>
                                <li>네이티브 자산: 7~14일</li>
                                <li>신규 소프트웨어는 보안 검토로 인해 더 오랜 시간이 소요될 수 있습니다.</li>
                                <li>
                                    자산을 우리 시스템에 통합하기 위해 필요한 프로그래밍에 추가 시간이 필요할 수 있습니다.
                                </li>
                            </ul>
                        </>
                    </div>
                </div>
            </div>
            <div className='listing-submit-mobile__footer'>
                <h4 className='listing-submit-mobile__footer__title'>
                    질문이 있거나 자산을 상장할 준비가 되셨다면, 공식 상장 관리자에게 문의해 주십시오:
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
                                개발자 / 신규 상장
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
                        귀하의 프로젝트가 요구 사항을 충족하지 않는 경우, 신청서를 제출하지 마십시오. 승인은 보장되지 않습니다. 거절된 경우 환불을 받게 됩니다.
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        MecaCEX는 거래 플랫폼만 제공하며 거래 성과를 보장하지 않습니다. 거래자를 유치하는 것은 귀하의 책임입니다.
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        * 우리는 언제든지 가격을 변경할 권리를 보유합니다. 그러나 가격 변경은 이미 지불한 사용자에게 영향을 미치지 않습니다.
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        <strong>상장 취소 정책: </strong>
                        우리는 언제든지 자산을 상장 취소할 권리를 보유합니다. 상장 취소의 일반적인 이유로는 비정상적인 웹사이트, 탐색기, 포기된 프로젝트 또는 비활성 블록체인 등이 있습니다. 우리는 최소 거래량 요구 사항을 강제하지 않지만, 여러 시장에서 최소 또는 제로 거래량이 있는 자산은 가장 성과가 낮은 시장이 종료될 수 있습니다.
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListingSubmitMobileKO;
