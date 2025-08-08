import { XTwitterIcon } from 'assets/icons';
import CoinGeckoIcon from 'assets/icons/CoinGeckoIcon';
import CoinMarketCapIcon from 'assets/icons/CoinMarketCapIcon';
import { SocialType, TokenSocial } from 'modules';
import { FaDiscord, FaLink, FaTelegramPlane } from 'react-icons/fa';
import React, { memo } from 'react';
import { RedditIconWithCircle } from 'assets/icons/RedditIconWithCircle';
import { DiscordIconWithCircle } from 'assets/icons/DiscordIconWithCircle';
import { TelegramIconWithCircle } from 'assets/icons/TelegramIconWithCircle';
import { CoinmarketcapIconWithCircle } from 'assets/icons/CoinmarketcapIconWithCircle';
import { CoinpaprikaIconWithCircle } from 'assets/icons/CoinpaprikaIconWithCircle';
import { TwitterIconWithCircle } from 'assets/icons/TwitterIconWithCircle';

function getIconFromUrl (tokenSocial: TokenSocial) {
    switch (tokenSocial?.socialType) {
        case SocialType.REDDIT:
            return <RedditIconWithCircle className='coin-list-socials__item__icon' />
        case SocialType.DISCORD:
            return <DiscordIconWithCircle className='coin-list-socials__item__icon' />
        case SocialType.TELEGRAM:
            return <TelegramIconWithCircle className='coin-list-socials__item__icon' />
        case SocialType.COINGECKO:
            return <CoinGeckoIcon className='coin-list-socials__item__icon' />
        case SocialType.COINMARKETCAP:
            return <CoinmarketcapIconWithCircle className='coin-list-socials__item__icon' />
        case SocialType.COINPAPRIKA:
            return <CoinpaprikaIconWithCircle className='coin-list-socials__item__icon' />
        case SocialType.TWITTER:
            return <TwitterIconWithCircle className='coin-list-socials__item__icon' />
        default:
            return <FaLink className='coin-list-socials__item__icon' />
    }
}

interface CoinListSocialProps {
    tokenSocials: TokenSocial[],
}

export const CoinListSocial = memo(({ tokenSocials }: CoinListSocialProps) => {
    return (
        <div className="coin-list-socials">
            {tokenSocials.map((item) => (
                <a key={item.id} href={item.url} title={item.socialType} target='blank' className="coin-list-socials__item">
                    {getIconFromUrl(item)}
                </a>
            ))}
        </div>
    )
})
