export const shortenString = (txid, getFromStart = 8, getToEnd = 3) => {
    if (!txid) return '';
    if (txid.length <= getFromStart + getToEnd - 1) {
        return txid;
    }
    const start = txid.slice(0, getFromStart);
    const end = txid.slice(-getToEnd);
    return `${start}...${end}`;
};
