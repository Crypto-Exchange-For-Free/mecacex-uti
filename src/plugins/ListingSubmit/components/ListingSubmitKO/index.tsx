import React from 'react';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import { DiscordIcon } from 'assets/icons/DiscordIcon';

const ListingSubmitKO: React.FC = () => {
    return (
        <>
            <div className='listing-submit__body'>
                <div className='listing-submit__body__header'>
                    <h4>상장 신청</h4>
                    <p className='listing-submit__hightline listing-submit__body__header__lablel'>
                        통합 수수료
                    </p>
                    <p className='listing-submit__body__header__price'>$499 USDT</p>
                </div>
                <div className='listing-submit__content'>
                    <div className='listing-submit__content__header'>
                        <div className='listing-submit__content__title'>유동성 요구 사항:</div>
                        <div className='listing-submit__content__description'>
                            각 현물 시장에 최소 $400의 총 가치가 잠긴 유동성 풀을 설정해야 합니다.
                        </div>
                    </div>
                    <div className='listing-submit__content__body'>
                        <>
                            <div className='listing-submit__content__sub__title'>요구 사항</div>
                            <ul className='listing-submit__content__sub__description'>
                                <li>
                                    현재 ICO를 진행 중이거나 우리 플랫폼을 ICO에 사용할 계획이 없어야 합니다.
                                </li>
                                <li>
                                    Telegram 또는 Discord에 활성 사용자 커뮤니티가 있어야 합니다.
                                </li>
                                <li>
                                    프로젝트를 설명하는 웹사이트가 있어야 하며 자산에 대한 세부 정보가 명확해야 합니다.
                                </li>
                                <li>
                                    존재하지 않는 제품을 광고하거나 허위 주장 또는 연관성을 만들지 않아야 합니다.
                                </li>
                                <li>블록 탐색기가 있어야 합니다 (토큰의 경우 해당 없음).</li>
                                <li>공식 트위터 계정이 있어야 합니다.</li>
                                <li>
                                    코인이 출시된 소프트웨어가 있는 경우 보안 검토를 통과해야 합니다.
                                </li>
                                <li>
                                    자산이 토큰인 경우 전송 세금이 없어야 합니다. 매수 및 매도 세금은 합리적인 한 허용됩니다. 상장 후 세금 변경은 상장 폐지로 이어질 수 있습니다.
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit__content__sub__title'>제공 혜택</div>
                            <ul className='listing-submit__content__sub__description'>
                                <li>
                                    최대 2개의 시장, 기본 페어링 선택 (BTC, LTC, ETH, BNB, USDC, USDT, DOGE, MECA).
                                </li>
                                <li>Twitter, Telegram, Discord 및 뉴스 블로그에 공지.</li>
                                <li>하이라이트된 자산 목록에 2일간 무료 광고.</li>
                                <li>무료 기술 지원, 정보 업데이트 및 지갑 업데이트.</li>
                                <li>제공한 유동성을 사용하는 기본 자동 시장 조성 (AMM).</li>
{/*                                 <li>
                                    보고하는 모든 애그리게이터 웹사이트에 데이터가 게시됩니다. 상장 후 통지를 보내야 할 수도 있습니다. 애그리게이터: CoinGecko, CoinMarketCap, Cryptorank, CoinPaprika, Blockspot.io, Coincodex, LiveCoinWatch, CoinMarketLeague.
                                </li> */}
                            </ul>
                        </>
                        <>
                            <div className='listing-submit__content__sub__title'>통합 시간</div>
                            <ul className='listing-submit__content__sub__description'>
                                <li>토큰: 2 - 4일</li>
                                <li>네이티브 자산: 7 - 14일</li>
                                <li>
                                    새로 출시된 소프트웨어는 보안 검토에 더 많은 시간이 걸릴 수 있습니다.
                                </li>
                                <li>
                                    자산을 시스템에 연결하기 위해 프로그래밍이 필요한 경우 추가 시간이 필요할 수 있습니다.
                                </li>
                            </ul>
                        </>
                    </div>
                </div>
            </div>
            <div className='listing-submit__footer'>
                <h4 className='listing-submit__footer__title'>
                    질문이 있거나 자산을 상장할 준비가 되셨다면, 공식 상장 관리자에게 문의하세요:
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
                                개발자 / 신규 상장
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
                        프로젝트가 요구 사항을 충족하지 않는 경우 신청서를 제출하지 마세요. 승인은 보장되지 않습니다. 거부된 경우 환불됩니다.
                    </div>
                    <div className='listing-submit__content__description'>
                        MecaCEX는 거래 플랫폼만 제공하며, 자산이 얼마나 잘 거래될지는 보장하지 않습니다. 자산에 거래자를 유치하는 것은 전적으로 귀하와 귀하의 프로젝트에 달려 있습니다.
                    </div>
                    <div className='listing-submit__content__description'>
                        * 가격은 언제든지 변경될 수 있습니다. 그러나 이미 지불한 사람에게는 가격을 변경하지 않습니다.
                    </div>
                    <div className='listing-submit__content__description'>
                        <strong>상장 폐지 정책: </strong>
                        언제든지 어떤 이유로든 자산이나 시장을 상장 폐지할 권리를 보유합니다. 그러나 상장 폐지의 주요 이유는 다음과 같습니다: 웹사이트가 더 이상 작동하지 않음, 탐색기가 더 이상 작동하지 않음, 팀이 프로젝트를 포기함, 또는 블록체인이 더 이상 새로운 블록을 생성하지 않거나 여러 포크가 있음. 최소 거래량 요구 사항은 없습니다. 그러나 자산이 오랜 기간 동안 매우 적은 거래량 또는 거래량이 없는 경우 여러 시장이 있는 경우 가장 성과가 저조한 시장을 폐쇄할 가능성이 높습니다.
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListingSubmitKO;
