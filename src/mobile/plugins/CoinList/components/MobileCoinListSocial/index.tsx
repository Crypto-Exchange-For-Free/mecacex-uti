import { XTwitterIcon } from 'assets/icons';
import CoinGeckoIcon from 'assets/icons/CoinGeckoIcon';
import CoinMarketCapIcon from 'assets/icons/CoinMarketCapIcon';
import { CoinmarketcapIconWithCircle } from 'assets/icons/CoinmarketcapIconWithCircle';
import { CoinpaprikaIconWithCircle } from 'assets/icons/CoinpaprikaIconWithCircle';
import { DiscordIconWithCircle } from 'assets/icons/DiscordIconWithCircle';
import { RedditIconWithCircle } from 'assets/icons/RedditIconWithCircle';
import { TelegramIconWithCircle } from 'assets/icons/TelegramIconWithCircle';
import { TwitterIconWithCircle } from 'assets/icons/TwitterIconWithCircle';
import { SocialType, TokenSocial } from 'modules';
import React, { memo } from 'react';
import { FaDiscord, FaLink, FaRedditAlien, FaTelegramPlane } from 'react-icons/fa';

function getIconFromUrl (tokenSocial: TokenSocial) {
    switch (tokenSocial?.socialType) {
        case SocialType.REDDIT:
            return <RedditIconWithCircle className='mobile-coin-list-socials__item__icon' />
        case SocialType.DISCORD:
            return <DiscordIconWithCircle className='mobile-coin-list-socials__item__icon' />
        case SocialType.TELEGRAM:
            return <TelegramIconWithCircle className='mobile-coin-list-socials__item__icon' />
        case SocialType.COINGECKO:
            return <CoinGeckoIcon className='mobile-coin-list-socials__item__icon' />
        case SocialType.COINMARKETCAP:
            return <CoinmarketcapIconWithCircle className='mobile-coin-list-socials__item__icon' />
        case SocialType.COINPAPRIKA:
            return <CoinpaprikaIconWithCircle className='mobile-coin-list-socials__item__icon' />
        case SocialType.TWITTER:
            return <TwitterIconWithCircle className='mobile-coin-list-socials__item__icon' />
        default:
            return <FaLink className='mobile-coin-list-socials__item__icon' />
    }
}

interface MobileCoinListSocialProps {
    tokenSocials: TokenSocial[],
}

export const MobileCoinListSocial = memo(({ tokenSocials }: MobileCoinListSocialProps) => {
    return (
        <div className="mobile-coin-list-socials">
            {tokenSocials.map((item) => (
                <a key={item.id} href={item.url} title={item.socialType} target='blank' className="mobile-coin-list-socials__item">
                    {getIconFromUrl(item)}
                </a>
            ))}
        </div>
    )
})
