const  formatHideEmail = (email: string) => {
    const [localPart, _] = email.split('@');
    const obfuscatedLocal = localPart.slice(0, 3) + '***';
    return `${obfuscatedLocal}@***`;
}
export default formatHideEmail;