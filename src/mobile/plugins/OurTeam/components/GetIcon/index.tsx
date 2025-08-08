import { FaFacebook, FaInstagram, FaTelegram, FaTwitter, FaUserAlt } from "react-icons/fa";
import React from 'react';

export function getIcon(name: string) {
    switch (name.toUpperCase()) {
        case 'FACEBOOK':
            return (
                <FaFacebook />
            );
        case 'INSTAGRAM':
            return (
                <FaInstagram />
            );
        case 'TWITTER':
            return (
                <FaTwitter />
            );
        case 'TELEGRAM':
            return (
                <FaTelegram />
            )
        default:
            return (
                <FaUserAlt />
            );
    }

    // use name to get link by (LinkPart1 + name + linkPart2)
}